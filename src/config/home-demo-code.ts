import azure from '../../examples/v3/home/azure.ts?raw';
import cloudinary from '../../examples/v3/home/cloudinary.ts?raw';
import disk from '../../examples/v3/home/disk.ts?raw';
import memory from '../../examples/v3/home/memory.ts?raw';
import s3 from '../../examples/v3/home/s3.ts?raw';

export const demoCode: Record<string, string> = { disk, memory, s3, cloudinary, azure };
