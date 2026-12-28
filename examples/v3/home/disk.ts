import express from 'express';
import { createUploader, disk } from 'express-file-wizardry';

const app = express();
const upload = createUploader({
  storage: disk({ directory: 'private-uploads' }),
});
const avatar = upload.single('avatar', {
  accept: 'image',
  maxSize: '5mb',
});

app.post('/avatar', avatar, (req, res) => {
  const file = avatar.get(req);
  res.json({
    key: file.key,
    path: file.path,
    type: file.mimetype,
  });
});

app.listen(3000);
