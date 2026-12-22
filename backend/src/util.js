export function requireSession(db, options = {}) {
    const { moderatorOnly = false, adminOnly = false } = options;

    return async (req, res, next) => {
        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        if (!session) {
            return res.status(401).json({ error: 'Not logged in' });
        }

        if (
            (options.moderatorOnly && session.role === '') ||
            (options.adminOnly && session.role !== 'admin')
        ) {
            return res.status(403).json({ error: 'Forbidden' });
        }

        req.user = session;
        next();
    }
}