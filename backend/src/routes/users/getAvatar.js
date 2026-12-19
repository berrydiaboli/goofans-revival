export default function ({ app, db }) {
    app.get('/users/getAvatar', async (req, res) => {
        const userId = String(req.query.userId ?? '').trim();

        if (!userId || !userId.match(/^[0-9+]+$/)) {
            res.status(400).json({ error: 'Invalid parameters' });
            return;
        }

        try {
            const { avatar, contentType } = await db.getAvatar(userId);
            res.setHeader('Content-Type', contentType);
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.setHeader('Cache-Control', 'no-cache');
            res.send(avatar);
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Failed to load avatar' });
        }
    });
}