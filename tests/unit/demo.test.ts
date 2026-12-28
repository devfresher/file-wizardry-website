import fs from 'node:fs';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import express, { type ErrorRequestHandler } from 'express';
import { createUploader, disk, UploadError } from 'express-file-wizardry';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { demoScenarios, demoStorages } from '../../src/config/home-demo';

const png = (size: number) => {
  const buffer = Buffer.alloc(size);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d, 0x49, 0x48, 0x44, 0x52]).copy(buffer);
  return buffer;
};
const executable = () => Buffer.concat([Buffer.from('MZ'), Buffer.alloc(2048)]);

const files: Record<string, Buffer> = { valid: png(48213), fake: executable(), large: png(5.5 * 1024 * 1024) };

describe('homepage demo', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'fw-demo-'));
  let server: ReturnType<express.Express['listen']>;
  let url: string;

  beforeAll(async () => {
    const app = express();
    const upload = createUploader({ storage: disk({ directory }) });
    const avatar = upload.single('avatar', { accept: 'image', maxSize: '5mb' });
    app.post('/avatar', avatar, (req, res) => {
      const file = avatar.get(req);
      res.json({ key: file.key, path: file.path, type: file.mimetype });
    });
    const onError: ErrorRequestHandler = (error, _req, res, next) => {
      if (!(error instanceof UploadError)) return next(error);
      res.status(error.status).json({ error: error.message, errorCode: error.errorCode });
    };
    app.use(onError);
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => resolve());
    });
    url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/avatar`;
  });

  afterAll(() => {
    server.close();
    fs.rmSync(directory, { recursive: true, force: true });
  });

  it.each(demoScenarios)('matches the package for "$label"', async (scenario) => {
    const form = new FormData();
    form.append('avatar', new Blob([new Uint8Array(files[scenario.id])], { type: 'image/png' }), scenario.file);
    const response = await fetch(url, { method: 'POST', body: form });
    const body = await response.json();
    if (scenario.error) {
      expect(response.status).toBe(scenario.error.status);
      expect(body).toEqual({ error: scenario.error.message, errorCode: scenario.error.errorCode });
    } else {
      expect(response.status).toBe(200);
      expect(body.type).toBe('image/png');
      expect(body.key).toMatch(/\.png$/);
    }
  });

  it.each(demoStorages)('shows the fields returned by the $id example', (storage) => {
    const code = fs.readFileSync(`examples/v3/home/${storage.id}.ts`, 'utf8');
    const body = code.match(/res\.json\(\{([\s\S]*?)\}\)/)![1];
    const keys = [...body.matchAll(/(\w+):/g)].map((m) => m[1]);
    expect(storage.result.map(([key]) => key)).toEqual(keys);
  });
});
