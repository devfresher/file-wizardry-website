import { S3Client } from '@aws-sdk/client-s3';
import express from 'express';
import { createUploader } from 'express-file-wizardry';
import { s3 } from 'express-file-wizardry/s3';

const app = express();
const upload = createUploader({
  storage: s3({
    client: new S3Client({ region: 'eu-west-1' }),
    bucket: 'my-uploads',
  }),
});
const avatar = upload.single('avatar', {
  accept: 'image',
  maxSize: '5mb',
});

app.post('/avatar', avatar, (req, res) => {
  const file = avatar.get(req);
  res.json({
    key: file.key,
    bucket: file.bucket,
    type: file.mimetype,
  });
});

app.listen(3000);
