import { rateLimit } from 'express-rate-limit';
import { requireAltcha } from '../../util.js';

const usernameRegex = /^([A-Za-z0-9]-?)+[A-Za-z0-9]$/;
const specialChars = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;

export default function ({ app, db }) {
    app.post('/auth/createAccount', rateLimit({
        windowMs: 60 * 60 * 1000,
        limit: 3,
        skipFailedRequests: true,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        message: { error: 'Too many requests' }
    }), requireAltcha(db), async (req, res) => {
        if (
            !req.body ||
            !req.body.username || typeof req.body.username !== 'string' || req.body.username.length < 3 || req.body.username.length > 20 || !usernameRegex.test(req.body.username) ||
            !req.body.password || typeof req.body.password !== 'string' || req.body.password.length < 8 || req.body.password.length > 64 || !specialChars.test(req.body.password)
        ) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        if (!(await db.getSetting('allow_create_accounts'))) {
            res.status(403).json({ error: 'Account creation is disabled' });
            return;
        }

        try {
            await db.createUser(req.body.username, req.body.password);
        } catch (e) {
            if (e?.code === '23505') {
                res.status(409).json({ error: 'Username already in use' });
                return;
            }
            throw e;
        }

        res.status(204).end();
    });
}