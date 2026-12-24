import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import pg from 'pg';
import * as Minio from "minio";
import { create, deriveHmacKeySecret, randomInt, CappedMap } from 'altcha-lib/frameworks/express';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';

/**
 * @typedef {Object} UserObject
 * @property {string} id
 * @property {string} username
 * @property {string} role
 * @property {number} creationDate
 * @property {string} bio
 * @property {string?} country
 * @property {number?} bannedUntil
 * @property {string?} bannedReason
 */

/**
 * @typedef {UserObject} SessionObject
 * @property {string} sessionId
 * @property {string} userId
 * @property {number} expiresAt
 */

/**
 * @typedef {UserObject & Omit<SessionObject, 'userId'>} SessionUserObject
 */

/**
 * @typedef {Object} UserReportObject
 * @property {string} id
 * @property {UserObject} reporter
 * @property {UserObject} reported
 * @property {string} reason
 * @property {string} creationDate
 */

function hashPassword(password) {
    return crypto.hash('sha256', password);
}

function comparePassword(password, hash) {
    const a = Buffer.from(hashPassword(password), 'hex');
    const b = Buffer.from(hash, 'hex');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
}

const sessionTimeoutHours = Number(process.env.SESSION_TIMEOUT_HOURS ?? 168);
const bucket = process.env.MINIO_BUCKET;

export default class Database {
    constructor() {
        this.pool = new pg.Pool({connectionString: process.env.DATABASE_URL});

        const minioURL = new URL(process.env.MINIO_ENDPOINT);
        this.minio = new Minio.Client({
            endPoint: minioURL.hostname,
            port: minioURL.port ? Number(minioURL.port) : (minioURL.protocol === 'https:' ? 443 : 80),
            useSSL: minioURL.protocol === 'https:',
            accessKey: process.env.MINIO_ACCESS_KEY_ID,
            secretKey: process.env.MINIO_SECRET_ACCESS_KEY
        });

        this.altcha = null; //inited by init
    }

    static async init() {
        const db = new Database();

        db.altcha = create({
            hmacSignatureSecret: process.env.ALTCHA_HMAC_KEY,
            hmacKeySignatureSecret: await deriveHmacKeySecret(process.env.ALTCHA_HMAC_KEY),
            deriveKey,
            createChallengeParameters: () => ({
                algorithm: 'PBKDF2/SHA-256',
                cost: 2000,
                counter: randomInt(2000, 5000),
                expiresAt: new Date(Date.now() + 10 * 60 * 1000),
            }),
            setCookie: { name: 'altcha', path: '/' },
            store: new CappedMap({ maxSize: 1000 }),
        });

        return db;
    }

    /**
     * @param {string} object 
     * @returns {Promise<Buffer>}
     */
    async #readFromBucket(object) {
        const stream = await this.minio.getObject(bucket, object);
        const chunks = [];

        return new Promise((resolve, reject) => {
            stream.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
            stream.on("end", () => resolve(Buffer.concat(chunks)));
            stream.on("error", reject);
        });
    }

    /** 
     * @param {string} username 
     * @param {string} password 
     */
    async createUser(username, password) {
        const wogcId = crypto.randomBytes(16).toString('hex');
        const passwordHash = hashPassword(password);

        await this.pool.query(`INSERT INTO users (
            wogc_id,
            username,
            password_hash,
            creation_date
        ) VALUES ($1, $2, $3, $4)`, [
            wogcId,
            username,
            passwordHash,
            Date.now()
        ]);
    }

    /**
     * @param {string} id
     * @returns {Promise<UserObject?>}
     */
    async getUserById(id) {
        const row = (await this.pool.query(`
            SELECT id, username, role, creation_date, bio, country, banned_until, banned_reason
            FROM users
            WHERE id = $1
        `, [id])).rows[0];

        return row ? this.#mapUserRow(row) : null;
    }

    /**
     * @param {string[]} ids
     * @returns {Promise<Map<string, UserObject>>}
     */
    async getUsersByIds(ids) {
        const rows = (await this.pool.query(`
            SELECT id, username, role, creation_date, bio, country, banned_until, banned_reason
            FROM users
            WHERE id = ANY($1)
        `, [ids])).rows;

        const map = new Map();
        rows.forEach(v => map.set(v.id, this.#mapUserRow(v)));
        return map;
    }

    #mapUserRow(row) {
        return {
            id: row.id,
            username: row.username,
            role: row.role,
            creationDate: Number(row.creation_date),
            bio: row.bio,
            country: row.country,
            bannedUntil: row.banned_until ? Number(row.banned_until) : null,
            bannedReason: row.banned_reason
        }
    }

    /**
     * @param {UserObject | SessionUserObject} object
     * @param {UserObject?} myself
     */
    safeUserObject(object, myself) {
        const output = {
            id: object.id,
            username: object.username,
            role: object.role,
            creationDate: object.creationDate,
            bio: object.bio,
            country: object.country,
            banned: this.objectIsBanned(object)
        };

        if (output.banned) {
            if (myself && (object.id === myself.id || myself.role !== '')) {
                output.bannedReason = object.bannedReason;
                output.bannedUntil = object.bannedUntil;
            }
        }

        if (object.sessionId) {
            output.sessionId = object.sessionId;
            output.expiresAt = object.expiresAt;
        }

        return output;
    }

    /**
     * @param {UserObject} object
     */
    objectIsBanned(object) {
        return object.bannedUntil === 0 || object.bannedUntil > Date.now();
    }
    
    /**
     * @param {string} username
     * @param {string} password
     * @returns {Promise<SessionUserObject>}
     */
    async login(username, password) {
        const row = (await this.pool.query(`
            SELECT id, wogc_id, username, password_hash, creation_date
            FROM users
            WHERE username = $1
        `, [username])).rows[0];

        if (!row || !comparePassword(password, row.password_hash)) {
            return null;
        }

        return await this.createSession(row.id);
    }

    /**
     * @param {string} userId
     * @returns {Promise<SessionUserObject?>}
     */
    async createSession(userId) {
        const user = await this.getUserById(userId);
        if (!user) return null;

        const id = crypto.randomBytes(32).toString('hex');
        const expiresAt = Date.now() + sessionTimeoutHours * 60 * 60 * 1000;

        await this.pool.query(`
            INSERT INTO sessions (id, user_id, expires_at)
            VALUES ($1, $2, $3)
        `, [id, userId, expiresAt]);

        return {
            ...user,
            sessionId: id,
            expiresAt,
        };
    }
    
    /**
     * @param {string} sessionId
     * @returns {Promise<SessionUserObject>}
     */
    async getSession(sessionId) {
        if (!sessionId) return null;

        const row = (await this.pool.query(`
            SELECT
                s.id AS session_id,
                s.expires_at,
                u.id AS user_id
            FROM sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.id = $1
        `, [sessionId])).rows[0];

        if (!row) return null;

        if (Number(row.expires_at) <= Date.now()) {
            await this.deleteSession(sessionId);
            return null;
        }

        return {
            ...(await this.getUserById(row.user_id)),
            sessionId: row.session_id,
            expiresAt: Number(row.expires_at),
        };
    }
    
    /**
     * @param {string} sessionId
     * @returns {Promise<boolean>}
     */
    async deleteSession(sessionId) {
        const res = await this.pool.query('DELETE FROM sessions WHERE id = $1', [sessionId]);
        return (res.rowCount ?? 0) > 0;
    }

    /**
     * @param {string} userId
     * @param {Buffer} buffer
     * @param {string} contentType
     */
    async setAvatar(userId, buffer, contentType) {
        await this.minio.putObject(bucket, `avatars/${userId}`, buffer, buffer.length, {
            'Content-Type': contentType,
        });
    }
    
    /**
     * @param {string} userId
     * @returns {Promise<{avatar: Buffer, contentType: string}>}
     */
    async getAvatar(userId) {
        const key = `avatars/${userId}`;
        try {
            const stat = await this.minio.statObject(bucket, key);
            const avatar = await this.#readFromBucket(key);

            return {
                avatar,
                contentType: stat.metaData?.['content-type'] ?? 'application/octet-stream',
            };
        } catch (e) {
            if (e?.code === 'NotFound' || e?.code === 'NoSuchKey') {
                return {
                    avatar: await fs.readFile(path.join(import.meta.dirname, './assets/defaultAvatar.png')),
                    contentType: 'image/png',
                };
            }
            throw e;
        }
    }

    /**
     * @param {string} userId
     * @param {string} country 
     * @returns {Promise<boolean>}
     */
    async setCountry(userId, country) {
        const res = await this.pool.query(`
            UPDATE users
            SET country = $2
            WHERE id = $1
        `, [userId, country]);
        return (res.rowCount ?? 0) > 0;
    }

    /**
     * @param {string} userId
     * @param {string} bio 
     * @returns {Promise<boolean>}
     */
    async setBio(userId, bio) {
        const res = await this.pool.query(`
            UPDATE users
            SET bio = $2
            WHERE id = $1
        `, [userId, bio]);
        return (res.rowCount ?? 0) > 0;
    }

    /**
     * @param {string} reporterId 
     * @param {string} reportedId 
     * @param {string} reason
     */
    async reportUser(reporterId, reportedId, reason) {
        await this.pool.query(`INSERT INTO user_reports (
            reporter_id,
            reported_id,
            reason,
            creation_date
        ) VALUES ($1, $2, $3, $4)`, [
            reporterId,
            reportedId,
            reason,
            Date.now()
        ]);
    }

    /**
     * @param {string} userId 
     * @param {string} reason 
     * @param {number?} duration in milliseconds
     * @returns {boolean}
     */
    async banUser(userId, reason, duration) {
        const res = await this.pool.query(`
            UPDATE users
            SET banned_until = $3,
                banned_reason = $2
            WHERE id = $1
        `, [userId, reason, (duration !== null && duration !== undefined) ? Date.now() + duration : 0]);
        return (res.rowCount ?? 0) > 0;
    }

    /**
     * @param {number} page 
     * @param {number} pageSize 
     * @returns {Promise<UserReportObject[]>}
     */
    async getUserReports(page = 0, pageSize = 20) {
        const rows = (await this.pool.query(`
            SELECT
                id,
                reporter_id,
                reported_id,
                reason,
                creation_date
            FROM user_reports
            ORDER BY creation_date DESC, id DESC
            LIMIT $1 OFFSET $2
        `, [pageSize, page * pageSize])).rows;

        const users = await this.getUsersByIds(rows.flatMap(row => [row.reporter_id, row.reported_id]));

        return rows.map(row => ({
            id: row.id,
            reporter: users.get(row.reporter_id),
            reported: users.get(row.reported_id),
            reason: row.reason,
            creationDate: Number(row.creation_date)
        }));
    }

    /**
     * @param {string} reportId
     * @returns {Promise<boolean>}
     */
    async deleteUserReport(reportId) {
        const res = await this.pool.query(`DELETE FROM user_reports WHERE id = $1`, [reportId]);
        return (res.rowCount ?? 0) > 0;
    }

    /**
     * @param {UserReportObject} object 
     * @param {UserObject?} myself
     */
    safeReportObject(object, myself) {
        return {
            id: object.id,
            reporter: this.safeUserObject(object.reporter, myself),
            reported: this.safeUserObject(object.reported, myself),
            reason: object.reason,
            creationDate: object.creationDate
        }
    }

    /**
     * @param {string} key 
     * @returns {any}
     */
    async getSetting(key) {
        const row = (await this.pool.query(`SELECT value FROM site_settings WHERE key = $1`, [key])).rows[0];
        if (!row) return;
        return row.value;
    }

    /**
     * @param {string} key
     * @param {any} value 
     */
    async setSetting(key, value) {
        await this.pool.query(`
            UPDATE site_settings
            SET value = $2::jsonb
            WHERE key = $1
        `, [key, value]);
    }

    async close() {
        await this.pool.end();
    }
}