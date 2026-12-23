/**
 * @param {import('./Database.js').default} db 
 * @param {Object} options
 * @param {boolean?} options.allowBanned
 * @param {boolean?} options.moderatorOnly
 * @param {boolean?} options.adminOnly
 */
export function requireSession(db, options = {}) {
    const { allowBanned = false, moderatorOnly = false, adminOnly = false } = options;

    return async (req, res, next) => {
        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        if (!session) {
            return res.status(401).json({ error: 'Not logged in' });
        }

        if (
            (!allowBanned && db.objectIsBanned(session)) ||
            (moderatorOnly && session.role === '') ||
            (adminOnly && session.role !== 'admin')
        ) {
            return res.status(403).json({ error: 'Forbidden' });
        }

        req.user = session;
        next();
    }
}