import { Controller, Get, Inject, Param, Post, Req, Res, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AnalyticsService } from './analytics.service.js';
import { NextAuthGuard } from '../auth/next-auth.guard.js';
import { CurrentUser } from '../common/decorators/user.decorator.js';
import type { User } from '../types/user.js';

@Controller('analytics')
export class AnalyticsController {
  constructor(@Inject(AnalyticsService) private readonly analyticsService: AnalyticsService) {}

  @Get('scan/:presetId')
  async trackScan(@Param('presetId') presetId: string, @Req() req: Request, @Res() res: Response) {
    const signature = req.query.signature as string;
    const destination = req.query.dest as string | undefined;
    if (!signature || !this.analyticsService.validateSignature(presetId, signature)) {
      return res.status(403).send('Invalid signature');
    }

    await this.analyticsService.recordScan(presetId, {
      userAgent: req.headers['user-agent'],
      ip: req.ip,
    });

    if (destination) {
      return res.redirect(destination);
    }

    return res.json({ ok: true });
  }

  @UseGuards(NextAuthGuard)
  @Get('summary/:presetId')
  async summary(@Param('presetId') presetId: string, @CurrentUser() user: User) {
    await this.analyticsService.ensureAccess(presetId, user.id);
    return this.analyticsService.summary(presetId);
  }
}
