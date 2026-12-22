export default function ({ app, db }) {
    app.get('/users/getUser', async (req, res) => {
        const userId = String(req.query.userId ?? '').trim();

        if (!userId || !userId.match(/^[1-9][0-9]*$/)) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        const user = await db.getUserById(userId);
        if (!user) {
            res.status(404).json({ error: 'User does not exist' });
            return;
        }

        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        res.status(200).json(db.safeUserObject(user, session));
    });
}