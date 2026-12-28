import { createUploader, disk } from 'express-file-wizardry';

const upload = createUploader({ storage: disk({ directory: 'private-uploads' }) });

const photos = upload.array(
  'photos',
  { accept: ['image/png', 'image/jpeg'], maxSize: '5mb', maxFiles: 5 },
  { maxTotalSize: '20mb', cleanupRejected: true },
);

const article = upload.fields({
  cover: { accept: 'image', maxSize: '5mb' },
  attachments: { accept: ['pdf', '.docx'], maxFiles: 3, optional: true },
});
