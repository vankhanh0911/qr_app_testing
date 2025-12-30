import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import { AssetsService } from './assets.service.js';
import { NextAuthGuard } from '../auth/next-auth.guard.js';

class UploadLogoDto {
  @IsString()
  data!: string;
}

@Controller('assets')
@UseGuards(NextAuthGuard)
export class AssetsController {
  private readonly service: AssetsService;

  constructor(assetsService?: AssetsService) {
    this.service = assetsService ?? new AssetsService();
  }

  @Post('upload-url')
  getUploadUrl(@Body('filename') filename: string) {
    return this.service.getUploadUrl(filename);
  }

  @Post('upload')
  async uploadLogo(@Body() dto: UploadLogoDto) {
    const url = await this.service.saveBase64Image(dto.data);
    return { url };
  }
}
