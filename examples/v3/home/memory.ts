import express from 'express';
import { createUploader } from 'express-file-wizardry';

const app = express();
const upload = createUploader();
const avatar = upload.single('avatar', {
  accept: 'image',
  maxSize: '5mb',
});

app.post('/avatar', avatar, (req, res) => {
  const file = avatar.get(req);
  res.json({
    bytes: file.buffer.length,
    type: file.mimetype,
  });
});

app.listen(3000);
