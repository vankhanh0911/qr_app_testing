import { BadRequestException, Injectable } from '@nestjs/common';
import { env } from '@qr-generator/config';
import crypto, { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';

@Injectable()
export class AssetsService {
  private readonly uploadDir = join(process.cwd(), 'uploads');

  constructor() {
    if (!existsSync(this.uploadDir)) {
      mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  getUploadUrl(filename: string) {
    const key = `${Date.now()}-${filename}`;
    const signed = crypto.createHmac('sha256', env.S3_SECRET_KEY).update(key).digest('hex');
    return {
      url: `${env.S3_ENDPOINT}/${env.ASSETS_BUCKET}/${key}?signature=${signed}`,
      fields: {}
    };
  }

  async saveBase64Image(dataUrl: string) {
    const match = /^data:(.+);base64,(.+)$/.exec(dataUrl);
    if (!match) {
      throw new BadRequestException('Invalid logo payload');
    }
    const mime = match[1];
    const base64 = match[2];
    const ext = this.getExtension(mime);
    if (!ext) {
      throw new BadRequestException('Unsupported logo format');
    }
    const buffer = Buffer.from(base64, 'base64');
    if (buffer.length > 1024 * 1024) {
      throw new BadRequestException('Logo vượt quá 1MB');
    }
    const filename = `${randomUUID()}.${ext}`;
    await fs.writeFile(join(this.uploadDir, filename), buffer);
    const base = (process.env.ASSETS_BASE_URL ?? env.TRACKING_BASE_URL ?? '').replace(/\/$/, '');
    return `${base}/uploads/${filename}`;
  }

  private getExtension(mime: string) {
    switch (mime) {
      case 'image/png':
        return 'png';
      case 'image/jpeg':
        return 'jpg';
      case 'image/svg+xml':
        return 'svg';
      default:
        return undefined;
    }
  }
}
