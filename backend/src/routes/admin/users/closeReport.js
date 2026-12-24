import { requireSession } from "../../../util.js";

export default function ({ app, db }) {
    app.post('/admin/users/closeReport', requireSession(db, { moderatorOnly: true }), async (req, res) => {
        if (
            !req.body ||
            typeof req.body.reportId !== 'string' || !req.body.reportId.match(/^[1-9][0-9]*$/)
        ) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }
        
        const deleted = await db.deleteUserReport(req.body.reportId);
        if (!deleted) {
            res.status(404).json({ error: 'Report not found' });
            return;
        }

        res.status(204).end();
    });
}