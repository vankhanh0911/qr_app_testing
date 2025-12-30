import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePresetDto } from './dto/create-preset.dto.js';
import { UpdatePresetDto } from './dto/update-preset.dto.js';
import { AnalyticsService } from '../analytics/analytics.service.js';
import { env } from '@qr-generator/config';

@Injectable()
export class PresetService {
  private readonly prismaClient: PrismaService;
  private readonly analyticsSvc: AnalyticsService;

  constructor(prisma?: PrismaService, analyticsService?: AnalyticsService) {
    this.prismaClient = prisma ?? new PrismaService();
    this.analyticsSvc = analyticsService ?? new AnalyticsService(this.prismaClient);
  }

  private async ensureUser(userId: string, email?: string) {
    if (!userId) return;
    await this.prismaClient.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: email ?? `${userId}@placeholder.dev`,
      },
    });
  }

  private async attachAnalytics<T extends { id: string; payload: string }>(
    presets: T[]
  ): Promise<
    Array<
      T & {
        analytics: { totalScans: number; lastScanAt?: Date | null; sparkline: number[] };
        trackingUrl?: string;
      }
    >
  > {
    if (!presets.length) {
      return presets.map((preset) => ({
        ...preset,
        analytics: { totalScans: 0, sparkline: [0, 0, 0, 0, 0, 0, 0] },
      }));
    }

    const presetIds = presets.map((preset) => preset.id);
    const stats = await this.prismaClient.qrScanEvent.groupBy({
      by: ['presetId'],
      _count: { _all: true },
      _max: { createdAt: true },
      where: { presetId: { in: presetIds } },
    });
    const statMap = new Map(
      stats.map((stat) => [
        stat.presetId,
        {
          totalScans: stat._count._all,
          lastScanAt: stat._max.createdAt ?? null,
        },
      ])
    );

    return presets.map((preset) => {
      const analytics = statMap.get(preset.id);
      const trackingUrl = this.buildTrackingUrl(preset);
      return {
        ...preset,
        analytics: {
          totalScans: analytics?.totalScans ?? 0,
          lastScanAt: analytics?.lastScanAt ?? null,
          sparkline: [0, 0, 0, 0, 0, 0, 0],
        },
        trackingUrl,
      };
    });
  }

  private buildTrackingUrl(preset: { id: string; payload: string }) {
    const signature = this.analyticsSvc.sign(preset.id);
    const base = (process.env.TRACKING_BASE_URL ?? env.TRACKING_BASE_URL).replace(/\/$/, '');
    const url = new URL(`/api/analytics/scan/${preset.id}`, base);
    url.searchParams.set('signature', signature);
    url.searchParams.set('dest', preset.payload);
    return url.toString();
  }

  async list(userId: string) {
    const presets = await this.prismaClient.qrPreset.findMany({
      where: {
        OR: [{ ownerId: userId }, { collaborators: { some: { userId } } }],
      },
      include: {
        collaborators: true,
      },
      orderBy: { updatedAt: 'desc' },
    });
    return this.attachAnalytics(presets);
  }

  async create(userId: string, userEmail: string | undefined, dto: CreatePresetDto) {
    await this.ensureUser(userId, userEmail);
    const preset = await this.prismaClient.qrPreset.create({
      data: {
        name: dto.name,
        payloadType: dto.payloadType,
        payload: dto.payload,
        frameStyle: dto.frameStyle,
        eyeStyle: dto.eyeStyle,
        palette: dto.palette,
        label: dto.label,
        logoUrl: dto.logoUrl,
        ownerId: userId,
      },
      include: { collaborators: true },
    });
    const [enriched] = await this.attachAnalytics([preset]);
    return enriched;
  }

  async getById(userId: string, presetId: string) {
    const preset = await this.prismaClient.qrPreset.findFirst({
      where: {
        id: presetId,
        OR: [{ ownerId: userId }, { collaborators: { some: { userId } } }],
      },
      include: {
        collaborators: true,
      },
    });
    if (!preset) {
      throw new NotFoundException('Preset not found');
    }
    const [enriched] = await this.attachAnalytics([preset]);
    return enriched;
  }

  async update(userId: string, presetId: string, dto: UpdatePresetDto) {
    const preset = await this.prismaClient.qrPreset.findFirst({
      where: { id: presetId, ownerId: userId },
    });
    if (!preset) {
      throw new NotFoundException('Preset not found or insufficient permissions');
    }

    const updated = await this.prismaClient.qrPreset.update({
      where: { id: presetId },
      data: {
        ...dto,
      },
      include: { collaborators: true },
    });
    const [enriched] = await this.attachAnalytics([updated]);
    return enriched;
  }

  async remove(userId: string, presetId: string) {
    const preset = await this.prismaClient.qrPreset.findFirst({
      where: { id: presetId, ownerId: userId },
    });
    if (!preset) {
      throw new NotFoundException('Preset not found or insufficient permissions');
    }

    await this.prismaClient.qrPreset.delete({ where: { id: presetId } });
    return { success: true };
  }
}
