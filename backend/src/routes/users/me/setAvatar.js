import multer from 'multer';
import { validAvatarMimes } from '@goofans/shared';
import { requireSession } from '../../../util.js';

const avatarUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1 * 1024 * 1024, // 1MB
        files: 1,
    },
    fileFilter(req, file, callback) {
        if (!validAvatarMimes.has(file.mimetype)) {
            const err = new Error('Unsupported file type');
            err.status = 400;
            return callback(err);
        }
        callback(null, true);
    },
});

export default function ({ app, db }) {
    app.post('/users/me/setAvatar', requireSession(db), async (req, res) => {
        const user = req.user;

        avatarUpload.single('avatar')(req, res, async (err) => {
            if (err) {
                if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
                    res.status(413).json({ error: 'Avatar is too large' });
                    return;
                }
                if (err.status === 400) {
                    res.status(400).json({ error: err.message });
                    return;
                }
                console.error(err);
                res.status(500).json({ error: 'Failed to save avatar' });
                return;
            }

            if (!req.file) {
                res.status(400).json({ error: 'Invalid parameters' });
                return;
            }

            try {
                await db.setAvatar(user.id, req.file.buffer, req.file.mimetype);
                res.status(204).end();
            } catch (err2) {
                console.error(err2);
                res.status(500).json({ error: 'Failed to save avatar' });
            }
        });
    });
}