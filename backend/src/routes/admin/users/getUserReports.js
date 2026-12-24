import { requireSession } from "../../../util.js";

export default function ({ app, db }) {
    app.get('/admin/users/getUserReports', requireSession(db, { moderatorOnly: true }), async (req, res) => {
        const page = Number(req.query.page ?? '0');

        if (
            !Number.isInteger(page)
        ) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        const reports = await db.getUserReports(page);

        return res.status(200).json(reports.map(report => db.safeReportObject(report, req.user)));
    });
}