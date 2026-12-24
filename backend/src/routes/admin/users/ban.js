import { requireSession } from '../../../util.js';

const userIdRegex = /^[1-9][0-9]*$/;

export default function ({ app, db }) {
    app.post('/admin/users/ban', requireSession(db, {moderatorOnly: true}), async (req, res) => {
        if (
            !req.body ||
            typeof req.body.userId !== 'string' || !userIdRegex.test(req.body.userId) || req.body.userId === req.user.id ||
            typeof req.body.reason !== 'string' ||
            !(req.body.duration === null || req.body.duration === undefined || typeof req.body.duration === 'number')
        ) {
            res.status(400).json({ error: "Invalid parameters" });
            return;
        }

        const user = await db.getUserById(req.body.userId);
        if (!user) {
            res.status(404).json({ error: "User does not exist" });
            return;
        }

        if (user.role !== 'moderator' && req.user.role !== 'admin') {
            res.status(403).json({ error: "Forbidden" });
        }
        
        await db.banUser(req.body.userId, req.body.reason, req.body.duration);

        res.status(204).end();
    });
}