import { rateLimit } from 'express-rate-limit';
import { requireSession } from '../../util.js';

const userIdRegex = /^[1-9][0-9]*$/;

export default function ({ app, db }) {
    app.post('/users/reportUser', requireSession(db), rateLimit({
        windowMs: 10 * 60 * 1000,
        limit: 10,
        skipFailedRequests: true,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        keyGenerator: (req) => req.user.id,
        message: { error: 'Too many requests' }
    }), async (req, res) => {
        const user = req.user;

        if (
            !req.body ||
            !req.body.userId || typeof req.body.userId !== 'string' || !userIdRegex.test(req.body.userId) || req.body.userId === user.id ||
            !req.body.reason || typeof req.body.reason !== 'string' || req.body.reason.trim().length < 3 || req.body.reason.trim().length > 200
        ) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        try {
            await db.reportUser(user.id, req.body.userId, req.body.reason.trim());
        } catch (e) {
            if (e?.code === '23503') {
                res.status(404).json({ error: 'User does not exist' });
                return;
            } else if (e?.code === '23505') {
                res.status(409).json({ error: 'User already reported' });
                return;
            }
            throw e;
        }

        res.status(204).end();
    });
}