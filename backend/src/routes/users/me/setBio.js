import { countries } from '@goofans/shared';

export default function ({ app, db }) {
    app.post('/users/me/setBio', async (req, res) => {
        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        if (!session) {
            res.status(401).json({ error: 'Not logged in' });
            return;
        }

        if (
            !req.body ||
            !req.body.bio || typeof req.body.bio !== 'string' || req.body.bio.length > 500
        ) {
            res.status(400).json({error: "Invalid parameters"});
            return;
        }
        
        await db.setBio(session.id, req.body.bio.trim().toUpperCase());
        res.status(204).end();
    });
}