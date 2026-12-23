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

/**
 * wrapping only needed because i want nice error messages
 * @param {import('./Database.js').default} db 
 */
export function requireAltcha(db) {
    const mw = db.altcha.middleware();

    return (req, res, next) => {
        Promise.resolve()
            .then(() => new Promise((resolve, reject) => {
                mw(req, res, (err) => (err ? reject(err) : resolve()));
            }))
            .then(() => next())
            .catch((err) => res.status(400).json({ error: 'Captcha failed' }));
    };
}