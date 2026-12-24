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

const userIdRegex = /^[1-9][0-9]*$/;

export default function ({ app, db }) {
    app.post('/admin/users/setAvatar', requireSession(db, {moderatorOnly: true}), async (req, res) => {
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
            if (
                !req.file ||
                !req.body ||
                !req.body.userId || typeof req.body.userId !== 'string' || !userIdRegex.test(req.body.userId)
            ) {
                res.status(400).json({ error: "Invalid parameters" });
                return;
            }
            const user = await db.getUserById(req.body.userId);
            if (!user) {
                res.status(404).json({ error: "User does not exist" });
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