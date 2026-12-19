import User from "./User.js";
import { request } from "./utils.js";
import FormData from 'form-data';

export default class GooFans {
    /**
     * @param {string} url
     */
    constructor(url) {
        this.url = url;
        this.sessionId = null;
    }

    /**
     * @param {string} url 
     * @param {string?} sessionId
     */
    static async create(url, sessionId) {
        const instance = new GooFans(url);
        if (!(await instance.status()).ok) throw "Server is unavailable";

        if (sessionId) {
            try {
                await instance.getMyInfo();
                instance.sessionId = sessionId;
            } catch (e) {/* do literally nothing */}
        }

        return instance;
    }

    /**
     * @returns {{ok: boolean, uptime: number}}
     */
    async status() {
        try {
            return await request(`${this.url}/`, {credentials: "include"});
        } catch (e) {
            console.error(e);
            return {ok: false, uptime: 0};
        }
    }
    
    /**
     * @param {string} username
     * @param {string} password
     */
    async createAccount(username, password) {
        return await request(`${this.url}/auth/register`, {
            method: 'POST',
            body: { username, password },
        });
    }
    
    /**
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {
        const data = await request(`${this.url}/auth/login`, {
            method: 'POST',
            body: { username, password },
        });
        this.sessionId = data?.sessionId ?? null;
        return data;
    }

    async logout() {
        await request(`${this.url}/auth/logout`, { method: 'POST' });
        this.sessionId = null;
    }

    async getMyInfo() {
        return await request(`${this.url}/users/me/info`);
    }

    /**
     * @param {File | Blob} file
     */
    async setAvatar(file) {
        const formData = new FormData();
        formData.append('avatar', file);

        await request(`${this.url}/users/me/setAvatar`, {
            method: 'POST',
            body: formData
        });
    }

    /**
     * @param {string} id 
     * @returns {User?}
     */
    async getUser(id) {
        try {
            const res = await request(`${this.url}/users/getUser?userId=${id}`);
            return new User(res);
        } catch (e) {}
    }
}