export default class GooFans {
    /**
     * @param {string} url
     */
    constructor(url) {
        this.url = url;
    }

    /**
     * @param {string} url 
     */
    static async create(url) {
        const instance = new GooFans(url);
        if (!(await instance.status()).ok) throw "Server is unavailable";
        return instance;
    }

    /**
     * @returns {{ok: boolean, uptime: number}}
     */
    async status() {
        try {
            const res = await fetch(`${this.url}/`, {credentials: "include"});
            return await res.json();
        } catch (e) {
            return {ok: false, uptime: 0};
        }
    }
}