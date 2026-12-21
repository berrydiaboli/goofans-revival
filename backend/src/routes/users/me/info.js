export default function ({ app, db }) {
    app.get('/users/me/info', async (req, res) => {
        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        if (!session) {
            res.status(401).json({ error: 'Not logged in' });
            return;
        }

        res.status(200).json({
            id: session.id,
            username: session.username,
            country: session.country,
            role: session.role
        });
    });
}