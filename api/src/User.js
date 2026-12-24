import FormData from 'form-data';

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
        /** @type {boolean} */
        this.banned = data.banned;
        /** @type {number?} */
        this.bannedUntil = data.bannedUntil;
        /** @type {string?} */
        this.bannedReason = data.bannedReason;
    }

    toJSON() {
        return {
            id: this.id,
            username: this.username,
            role: this.role,
            creationDate: this.creationDate,
            bio: this.bio,
            country: this.country
        };
    }

    getAvatarURL() {
        return `${this._goofans.url}/users/getAvatar?userId=${this.id}`;
    }

    /**
     * @param {string} reason 
     */
    async report(reason) {
        await this._goofans._request('/users/reportUser', {
            method: 'POST',
            body: {
                userId: this.id,
                reason
            }
        });
    }

    /**
     * moderator only
     * @param {string} bio 
     */
    async adminSetBio(bio) {
        await this._goofans._request(`/admin/users/setBio`, {
            method: 'POST',
            body: {
                userId: this.id,
                bio
            }
        });
    }

    /**
     * moderator only
     * @param {File | Blob} file
     */
    async adminSetAvatar(file) {
        const formData = new FormData();
        formData.append('userId', this.id);
        formData.append('avatar', file);

        await this._goofans._request(`/admin/users/setAvatar`, {
            method: 'POST',
            body: formData
        });
    }

    /**
     * moderator only
     * @param {string} reason
     * @param {number?} duration in milliseconds
     */
    async adminBan(reason, duration) {
        await this._goofans._request(`/admin/users/ban`, {
            method: 'POST',
            body: {
                userId: this.id,
                reason,
                duration
            }
        });
    }
}