export default function ({ app, db }) {
    app.get('/users/getUser', async (req, res) => {
        const userId = String(req.query.userId ?? '').trim();

        if (!userId || !userId.match(/^[0-9+]+$/)) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        const user = await db.getUserById(userId);
        if (!user) {
            res.status(404).json({ error: 'User does not exist' });
            return;
        }

        res.status(200).json(user);
    });
}