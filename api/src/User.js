export default class User {
    constructor(data, goofans) {
        /** @type {import('./GooFans.js').default} */
        this._goofans = goofans;

        /** @type {string} */
        this.id = data.id;
        /** @type {string} */
        this.username = data.username;
        /** @type {'' | 'moderator' | 'admin'} */
        this.role = data.role;
        /** @type {number} */
        this.creationDate = data.creationDate;
        /** @type {string} */
        this.bio = data.bio;
        /** @type {string?} */
        this.country = data.country;
    }

    toJSON() {
        return {
            id: this.id,
            username: this.username,
            isAdmin: this.isAdmin,
            creationDate: this.creationDate,
            bio: this.bio,
            country: this.country
        };
    }

    isMyself() {
        
    }

    getAvatarURL() {
        return `${this._goofans.url}/users/getAvatar?userId=${this.id}`;
    }
}