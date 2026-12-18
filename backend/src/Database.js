import crypto from 'node:crypto';
import pg from 'pg';

/**
 * @typedef {Object} UserObject
 * @property {string} id
 * @property {string} username
 * @property {boolean} isAdmin
 * @property {number} creationDate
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

export default class Database {
    constructor() {
        this.pool = new pg.Pool({connectionString: process.env.DATABASE_URL});
    }

    /** 
     * @param {string} username 
     * @param {string} password 
     * @returns {boolean} created
     */
    async createUser(username, password) {
        const wogcId = crypto.randomBytes(16).toString('hex');
        const passwordHash = hashPassword(password);

        try {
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
            return true;
        } catch (e) {
            if (e?.code === '23505') { // duplicate key -> username already exists
                return false;
            }
            throw e;
        }
    }

    /**
     * @param {string} id
     * @returns {UserObject | null}
     */
    async getUserById(id) {
        const row = (await this.pool.query(`
            SELECT id, username, is_admin, creation_date
            FROM users
            WHERE id = $1
        `, [id])).rows[0];

        return row ? {
            id: row.id,
            username: row.username,
            isAdmin: row.is_admin,
            creationDate: Number(row.creation_date)
        } : null;
    }
    
    /**
     * @param {string} username
     * @param {string} password
     * @returns {SessionUserObject | null}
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
     * @returns {SessionUserObject | null}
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
     * @returns {SessionUserObject | null}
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
     * @returns {boolean}
     */
    async deleteSession(sessionId) {
        const res = await this.pool.query('DELETE FROM sessions WHERE id = $1', [sessionId]);
        return (res.rowCount ?? 0) > 0;
    }

    async close() {
        await this.pool.end();
    }
}