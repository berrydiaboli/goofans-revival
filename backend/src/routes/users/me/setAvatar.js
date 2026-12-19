import multer from 'multer';
import { validAvatarMimes } from '@goofans/shared';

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
    app.post('/users/me/setAvatar', async (req, res) => {
        const sessionId = req.cookies?.sessionId;
        const session = sessionId ? await db.getSession(sessionId) : null;

        if (!session) {
            res.status(401).json({ error: 'Not logged in' });
            return;
        }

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
                await db.setAvatar(session.id, req.file.buffer, req.file.mimetype);
                res.status(204).end();
            } catch (err2) {
                console.error(err2);
                res.status(500).json({ error: 'Failed to save avatar' });
            }
        });
    });
}