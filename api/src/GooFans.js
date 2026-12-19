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
     * @param {string} path 
     * @param {Object} options 
     * @returns {*}
     */
    async #request(path, options = {}) {
        const headers = {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...(options.headers ?? {}),
        };

        const res = await fetch(`${this.url}${path}`, {
            credentials: 'include',
            ...options,
            body: options.body ? JSON.stringify(options.body) : undefined,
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
     * @returns {{ok: boolean, uptime: number}}
     */
    async status() {
        try {
            return await this.#request(`/`, {credentials: "include"});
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
        return await this.#request('/auth/register', {
            method: 'POST',
            body: { username, password },
        });
    }
    
    /**
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {
        const data = await this.#request('/auth/login', {
            method: 'POST',
            body: { username, password },
        });
        this.sessionId = data?.sessionId ?? null;
        return data;
    }

    async logout() {
        await this.#request('/auth/logout', { method: 'POST' });
        this.sessionId = null;
    }

    async getMyInfo() {
        return await this.#request('/users/me/info');
    }
}