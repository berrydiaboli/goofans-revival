import User from "./User.js";
import UserReport from "./UserReport.js";
import FormData from 'form-data';

export default class GooFans {
    /**
     * @param {string} url
     */
    constructor(url) {
        this.url = url;
        this.sessionId = null;
        /** @type {User?} */
        this.myself = null;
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
                instance.myself = new User(await instance.getSession(), instance);
                instance.sessionId = sessionId;
            } catch (e) {}
        }
        return instance;
    }

    /**
     * @param {string} path
     * @param {Object} options
     * @returns {Promsie<any>}
     */
    async _request(path, options = {}) {
        const headers = options.headers ?? {};

        if (options.body && !(options.body instanceof FormData)) {
            options.body = JSON.stringify(options.body);
            headers['Content-Type'] = 'application/json';
        }

        if (this.sessionId) {
            headers['Cookie'] = `sessionId=${this.sessionId}`;
        }

        const res = await fetch(this.url + path, {
            credentials: 'include',
            ...options,
            headers,
        });

        let data = await res.text();
        if (data !== "") data = JSON.parse(data);
        if (!res.ok) {
            throw new Error(data?.error ?? `Request failed (${res.status})`);
        }

        return data;
    }

    /**
     * @returns {Promise<{ok: boolean, uptime: number}>}
     */
    async status() {
        try {
            return await this._request(`/`);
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
        return await this._request(`/auth/createAccount`, {
            method: 'POST',
            body: { username, password },
        });
    }
    
    /**
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {
        const data = await this._request(`/auth/login`, {
            method: 'POST',
            body: { username, password },
        });
        this.sessionId = data?.sessionId ?? null;
        this.myself = new User(data, this);
        return data;
    }

    async logout() {
        await this._request(`/auth/logout`, { method: 'POST' });
        this.sessionId = null;
    }

    async getSession() {
        return await this._request(`/users/me/getSession`);
    }

    /**
     * @param {File | Blob} file
     */
    async setAvatar(file) {
        const formData = new FormData();
        formData.append('avatar', file);

        await this._request(`/users/me/setAvatar`, {
            method: 'POST',
            body: formData
        });
    }

    /**
     * @param {string} country 
     */
    async setCountry(country) {
        await this._request(`/users/me/setCountry`, {
            method: 'POST',
            body: { country }
        });
    }

    /**
     * @param {string} bio 
     */
    async setBio(bio) {
        await this._request(`/users/me/setBio`, {
            method: 'POST',
            body: { bio }
        });
    }

    /**
     * @param {string} id 
     * @returns {Promise<User?>}
     */
    async getUser(id) {
        try {
            const res = await this._request(`/users/getUser?userId=${id}`);
            return new User(res, this);
        } catch (e) {}
    }

    /**
     * moderator only
     * @param {number} page
     */
    async getUserReports(page = 0) {
        return (await this._request(`/admin/users/getUserReports?page=${page}`)).map(data => new UserReport(data, this));
    }

    /**
     * admin only
     * @param {string} key 
     * @param {any} value 
     */
    async setSetting(key, value) {
        await this._request(`/admin/setSetting`, {
            method: 'POST',
            body: { key, value }
        });
    }
}