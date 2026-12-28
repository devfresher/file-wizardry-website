import { BlobServiceClient } from '@azure/storage-blob';
import express from 'express';
import { createUploader } from 'express-file-wizardry';
import { azure } from 'express-file-wizardry/azure';

const app = express();
const service = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING ?? '',
);
const upload = createUploader({
  storage: azure({
    container: service.getContainerClient('uploads'),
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
    container: file.container,
    type: file.mimetype,
  });
});

app.listen(3000);
