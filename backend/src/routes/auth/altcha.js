import { createChallenge } from 'altcha-lib'

export default function ({ app, db }) {
    app.get('/auth/altcha', db.altcha.challengeHandler);
}