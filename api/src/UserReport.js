import User from './User.js';

export default class UserReport {
    constructor(data, goofans) {
        /** @type {import('./GooFans.js').default} */
        this._goofans = goofans;

        /** @type {string} */
        this.id = data.id;
        /** @type {string} */
        this.reporter = new User(data.reporter, goofans);
        /** @type {string} */
        this.reported = new User(data.reported, goofans);
        /** @type {string} */
        this.reason = data.reason;
        /** @type {number} */
        this.creationDate = data.creationDate;
    }

    async close() {
        await this._goofans._request('/admin/closeUserReport', {
            method: 'POST',
            body: { reportId: this.id }
        });
    }
}