import { S3Client } from '@aws-sdk/client-s3';
import { BlobServiceClient } from '@azure/storage-blob';
import { v2 as cloudinaryClient } from 'cloudinary';
import { disk, memory } from 'express-file-wizardry';
import { azure } from 'express-file-wizardry/azure';
import { cloudinary } from 'express-file-wizardry/cloudinary';
import { s3 } from 'express-file-wizardry/s3';

const inMemory = memory();
const onDisk = disk({ directory: 'private-uploads' });

const inS3 = s3({
  client: new S3Client({ region: process.env.AWS_REGION }),
  bucket: 'my-uploads',
});

cloudinaryClient.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});
const inCloudinary = cloudinary({ client: cloudinaryClient });

const service = BlobServiceClient.fromConnectionString(process.env.AZURE_STORAGE_CONNECTION_STRING ?? '');
const inAzure = azure({ container: service.getContainerClient('uploads') });
