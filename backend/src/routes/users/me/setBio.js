import { countries } from '@goofans/shared';
import { requireSession } from '../../../util.js';

export default function ({ app, db }) {
    app.post('/users/me/setBio', requireSession(db), async (req, res) => {
        const user = req.user;

        if (
            !req.body ||
            !req.body.bio || typeof req.body.bio !== 'string' || req.body.bio.trim().length > 1000
        ) {
            res.status(400).json({error: "Invalid parameters"});
            return;
        }
        
        await db.setBio(user.id, req.body.bio.trim());
        res.status(204).end();
    });
}