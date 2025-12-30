import { Module } from '@nestjs/common';
import { PresetController } from './preset.controller.js';
import { PresetService } from './preset.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AnalyticsModule } from '../analytics/analytics.module.js';

@Module({
  imports: [PrismaModule, AnalyticsModule],
  controllers: [PresetController],
  providers: [PresetService],
  exports: [PresetService]
})
export class PresetModule {}
