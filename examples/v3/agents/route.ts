import express, { type ErrorRequestHandler, type RequestHandler } from 'express';
import { createUploader, disk, UploadError } from 'express-file-wizardry';

declare const requireUser: RequestHandler; // Your app's authentication middleware.
declare const saveAvatar: (key: string) => Promise<void>; // Your app's database call.

const app = express();
const upload = createUploader({
  storage: disk({ directory: 'private-uploads' }),
  key: ({ file, id }) => `avatars/${id}${file.extension}`,
  cleanupRejected: true, // Removes the file after a response of 400 or higher.
  onCleanupError: (errors) => console.error(errors),
});
const avatar = upload.single('avatar', { accept: 'image', maxSize: '5mb' });

app.post('/avatar', requireUser, avatar, async (req, res, next) => {
  const file = avatar.get(req);
  try {
    await saveAvatar(file.key);
    res.status(201).json({ key: file.key, type: file.mimetype, size: file.size });
  } catch (error) {
    next(error); // Express 4 needs this to send an error response.
  }
});

const onError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!(error instanceof UploadError)) return next(error);
  res.status(error.status).json({ error: error.message, code: error.errorCode, field: error.field });
};
app.use(onError);

app.listen(3000);
