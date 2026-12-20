import { countries } from '@goofans/shared';

export default function ({ app, db }) {
    app.post('/users/me/setCountry', async (req, res) => {
        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        if (!session) {
            res.status(401).json({ error: 'Not logged in' });
            return;
        }

        if (
            !req.body ||
            !req.body.country || typeof req.body.country !== 'string' || !countries.has(req.body.country.trim().toUpperCase())
        ) {
            res.status(400).json({error: "Invalid parameters"});
            return;
        }
        
        await db.setCountry(session.id, req.body.country.trim().toUpperCase());
        res.status(204).end();
    });
}