export default function ({ app, db }) {
    app.post('/auth/logout', async (req, res) => {
        const sessionId = req.cookies?.sessionId;
        if (sessionId) await db.deleteSession(sessionId);

        res.clearCookie('sessionId', {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
        });

        res.status(204).end();
    });
}