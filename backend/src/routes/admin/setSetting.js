import { requireSession } from "../../util.js";

export default function ({ app, db }) {
    app.post('/admin/setSetting', requireSession(db, { adminOnly: true }), async (req, res) => {
        if (
            !req.body ||
            !req.body.key || typeof req.body.key !== 'string' ||
            !('value' in req.body)
        ) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        await db.setSetting(req.body.key, req.body.value);
        res.status(204).end();
    });
}