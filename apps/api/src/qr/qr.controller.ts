import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { QrService } from './qr.service.js';
import { GenerateQrDto } from './dto/generate-qr.dto.js';
import { NextAuthGuard } from '../auth/next-auth.guard.js';

@Controller('qr')
export class QrController {
  constructor(private readonly qrService: QrService) {}

  @UseGuards(NextAuthGuard)
  @Post('generate')
  generate(@Body() dto: GenerateQrDto) {
    return this.qrService.generate(dto);
  }
}
