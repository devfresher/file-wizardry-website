import express, { type ErrorRequestHandler, type RequestHandler } from 'express';
import { createUploader, disk, UploadError } from 'express-file-wizardry';

declare const requireUser: RequestHandler; // Your app's authentication middleware.
declare const saveAvatar: (key: string) => Promise<void>; // Your app's database call.

const app = express();
const upload = createUploader({
  storage: disk({ directory: 'private-uploads' }),
  key: ({ file, id }) => `avatars/${id}${file.extension}`,
});
const avatar = upload.single('avatar', { accept: 'image', maxSize: '5mb' });

app.post('/avatar', requireUser, avatar, async (req, res, next) => {
  const file = avatar.get(req);
  try {
    await saveAvatar(file.key);
    res.status(201).json({ key: file.key, type: file.mimetype, size: file.size });
  } catch (error) {
    await upload.remove(file).catch(() => undefined);
    next(error);
  }
});

const onError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!(error instanceof UploadError)) return next(error);
  res.status(error.status).json({ error: error.message, code: error.errorCode, field: error.field });
};
app.use(onError);

app.listen(3000);
