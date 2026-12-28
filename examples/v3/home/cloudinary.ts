import { v2 as client } from 'cloudinary';
import express from 'express';
import { createUploader } from 'express-file-wizardry';
import { cloudinary } from 'express-file-wizardry/cloudinary';

const app = express();
const upload = createUploader({
  storage: cloudinary({ client }),
});
const avatar = upload.single('avatar', {
  accept: 'image',
  maxSize: '5mb',
});

app.post('/avatar', avatar, (req, res) => {
  const file = avatar.get(req);
  res.json({
    key: file.key,
    url: file.url,
    type: file.mimetype,
  });
});

app.listen(3000);
