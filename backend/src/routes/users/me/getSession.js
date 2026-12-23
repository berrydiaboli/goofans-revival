import { requireSession } from "../../../util.js";

export default function ({ app, db }) {
    app.get('/users/me/getSession', requireSession(db, {allowBanned: true}), async (req, res) => {
        const user = req.user;

        res.status(200).json(db.safeUserObject(user, user));
    });
}