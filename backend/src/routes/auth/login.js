import { requireAltcha } from "../../util.js";

export default function ({ app, db }) {
    app.post('/auth/login', requireAltcha(db), async (req, res) => {
        if (
            !req.body ||
            !req.body.username || typeof req.body.username !== 'string' ||
            !req.body.password || typeof req.body.password !== 'string'
        ) {
            res.status(400).json({error: "Invalid parameters"});
            return;
        }

        const session = await db.login(req.body.username, req.body.password);
        if (!session) {
            res.status(401).json({error: "Invalid username or password"});
            return;
        }

        res.cookie('sessionId', session.sessionId, {
            sameSite: 'lax',
            expires: new Date(session.expiresAt),
            path: '/'
        });
        res.status(200).json(db.safeUserObject(session, session));
    });
}