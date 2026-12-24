import User from './User.js';

export default class UserReport {
    constructor(data, goofans) {
        /** @type {import('./GooFans.js').default} */
        this._goofans = goofans;

        /** @type {string} */
        this.id = data.id;
        /** @type {User} */
        this.reporter = new User(data.reporter, goofans);
        /** @type {User} */
        this.reported = new User(data.reported, goofans);
        /** @type {string} */
        this.reason = data.reason;
        /** @type {number} */
        this.creationDate = data.creationDate;
    }

    async close() {
        await this._goofans._request('/admin/users/closeUserReport', {
            method: 'POST',
            body: { reportId: this.id }
        });
    }
}