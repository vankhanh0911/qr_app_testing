import { Injectable } from '@nestjs/common';
import QRCode from 'qrcode';
import type { GenerateQrDto } from './dto/generate-qr.dto.js';

@Injectable()
export class QrService {
  async generate(dto: GenerateQrDto) {
    const svg = await QRCode.toString(dto.payload, {
      type: 'svg',
      color: {
        dark: dto.palette.modules,
        light: dto.palette.background
      }
    });

    const pngDataUrl = await QRCode.toDataURL(dto.payload, {
      color: {
        dark: dto.palette.modules,
        light: dto.palette.background
      }
    });

    return {
      svg,
      png: pngDataUrl
    };
  }
}
