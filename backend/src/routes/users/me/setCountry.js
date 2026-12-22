import { countries } from '@goofans/shared';
import { requireSession } from '../../../util.js';

export default function ({ app, db }) {
    app.post('/users/me/setCountry', requireSession(db), async (req, res) => {
        const user = req.user;

        if (
            !req.body ||
            !req.body.country || typeof req.body.country !== 'string' || !countries.has(req.body.country.trim().toUpperCase())
        ) {
            res.status(400).json({error: "Invalid parameters"});
            return;
        }
        
        await db.setCountry(user.id, req.body.country.trim().toUpperCase());
        res.status(204).end();
    });
}