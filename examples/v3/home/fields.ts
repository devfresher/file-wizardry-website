import express from 'express';
import { createUploader, disk } from 'express-file-wizardry';

const app = express();
const upload = createUploader({
  storage: disk({ directory: 'private-uploads' }),
});

const article = upload.fields({
  cover: { accept: 'image', maxSize: '5mb' },
  attachments: {
    accept: ['pdf', '.docx'],
    maxFiles: 10,
    optional: true,
  },
});

app.post('/articles', article, (req, res) => {
  const { cover, attachments } = article.get(req);
  res.json({
    cover: cover.key,
    attachments: attachments.map((file) => file.key),
  });
});
