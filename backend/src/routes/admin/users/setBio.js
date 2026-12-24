import { requireSession } from '../../../util.js';

const userIdRegex = /^[1-9][0-9]*$/;

export default function ({ app, db }) {
    app.post('/admin/users/setBio', requireSession(db, {moderatorOnly: true}), async (req, res) => {
        const user = req.user;

        if (
            !req.body ||
            !req.body.userId || typeof req.body.userId !== 'string' || !userIdRegex.test(req.body.userId) ||
            !req.body.bio || typeof req.body.bio !== 'string' || req.body.bio.trim().length > 1000
        ) {
            res.status(400).json({ error: "Invalid parameters" });
            return;
        }
        
        const updated = await db.setBio(req.body.userId, req.body.bio.trim());
        if (!updated) {
            res.status(404).json({ error: "User does not exist" });
            return;
        }

        res.status(204).end();
    });
}