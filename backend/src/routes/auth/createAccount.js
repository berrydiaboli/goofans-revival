import { rateLimit } from 'express-rate-limit';

const usernameRegex = /^([A-Za-z0-9]-?)+[A-Za-z0-9]$/g
const specialChars = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;

export default function ({ app, db }) {
    app.post('/auth/createAccount', rateLimit({
        windowMs: 60 * 60 * 1000,
        limit: 3,
        skipFailedRequests: true,
        standardHeaders: 'draft-8',
        legacyHeaders: false
    }), async (req, res) => {
        if (
            !req.body ||
            !req.body.username || typeof req.body.username !== 'string' || req.body.username.length < 3 || req.body.username.length > 20 || !usernameRegex.test(req.body.username) ||
            !req.body.password || typeof req.body.password !== 'string' || req.body.password.length < 8 || req.body.password.length > 64 || !specialChars.test(req.body.password)
        ) {
            res.status(400).json({created: false, error: "Invalid parameters"});
            return;
        }

        const created = await db.createUser(req.body.username, req.body.password);
        if (!created) {
            res.status(409).json({created: false, error: "Username already in use"});
            return;
        }

        res.status(201).json({created: true});
    });
}