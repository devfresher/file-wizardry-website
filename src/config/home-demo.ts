export interface DemoStorage {
  id: string;
  label: string;
  install?: string;
  destination: string;
  result: [string, string][];
}

export const demoStorages: DemoStorage[] = [
  {
    id: 'disk',
    label: 'Disk',
    destination: 'private-uploads/',
    result: [
      ['key', '0b9c…e1.png'],
      ['path', '/app/private-uploads/0b9c…e1.png'],
      ['type', 'image/png'],
    ],
  },
  {
    id: 'memory',
    label: 'Memory',
    destination: 'file.buffer',
    result: [
      ['bytes', '48213'],
      ['type', 'image/png'],
    ],
  },
  {
    id: 's3',
    label: 'S3',
    install: '@aws-sdk/client-s3 @aws-sdk/lib-storage',
    destination: 's3://my-uploads',
    result: [
      ['key', '0b9c…e1.png'],
      ['bucket', 'my-uploads'],
      ['type', 'image/png'],
    ],
  },
  {
    id: 'cloudinary',
    label: 'Cloudinary',
    install: 'cloudinary',
    destination: 'Cloudinary',
    result: [
      ['key', 'image/upload/0b9c…e1'],
      ['url', 'https://res.cloudinary.com/…'],
      ['type', 'image/png'],
    ],
  },
  {
    id: 'azure',
    label: 'Azure',
    install: '@azure/storage-blob',
    destination: 'uploads container',
    result: [
      ['key', '0b9c…e1.png'],
      ['container', 'uploads'],
      ['type', 'image/png'],
    ],
  },
];

export interface DemoScenario {
  id: string;
  label: string;
  file: string;
  /** Index of the step that rejects the file, if any. */
  failAt?: number;
  steps: string[];
  error?: { status: number; errorCode: string; message: string };
}

export const demoSteps = ['Receive', 'Check content', 'Enforce limits', 'Store'];

export const demoScenarios: DemoScenario[] = [
  {
    id: 'valid',
    label: 'Real image',
    file: 'avatar.png',
    steps: ['Field "avatar"', 'PNG signature found', '47 KB of 5 MB', 'Stored'],
  },
  {
    id: 'fake',
    label: 'Renamed program',
    file: 'photo.png',
    failAt: 1,
    steps: ['Field "avatar"', 'Content is an executable', 'Skipped', 'Nothing stored'],
    error: { status: 415, errorCode: 'TYPE_NOT_ALLOWED', message: 'This type of file is not allowed.' },
  },
  {
    id: 'large',
    label: 'Too large',
    file: 'holiday.png',
    failAt: 2,
    steps: ['Field "avatar"', 'PNG signature found', '5.5 MB, over the 5 MB limit', 'Nothing kept'],
    error: { status: 413, errorCode: 'FILE_TOO_LARGE', message: 'The file is too large.' },
  },
];
