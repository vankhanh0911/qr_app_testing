import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { env } from '@qr-generator/config';
import crypto from 'node:crypto';

@Injectable()
export class AnalyticsService {
  private readonly prismaClient: PrismaService;

  constructor(prisma?: PrismaService) {
    this.prismaClient = prisma ?? new PrismaService();
  }

  sign(presetId: string) {
    return crypto.createHmac('sha256', env.QR_ANALYTICS_SIGNING_KEY).update(presetId).digest('hex');
  }

  validateSignature(presetId: string, signature: string) {
    return this.sign(presetId) === signature;
  }

  async recordScan(presetId: string, meta: { userAgent?: string; ip?: string }) {
    await this.prismaClient.qrScanEvent.create({
      data: {
        presetId,
        userAgent: meta.userAgent,
        ipAddress: meta.ip,
      },
    });

    const totalScans = await this.prismaClient.qrScanEvent.count({ where: { presetId } });
    return { totalScans };
  }

  async ensureAccess(presetId: string, userId: string) {
    const canAccess = await this.prismaClient.qrPreset.count({
      where: {
        id: presetId,
        OR: [{ ownerId: userId }, { collaborators: { some: { userId } } }],
      },
    });
    if (!canAccess) {
      throw new ForbiddenException('Không có quyền xem thống kê preset này');
    }
  }

  async summary(presetId: string) {
    const totalScans = await this.prismaClient.qrScanEvent.count({ where: { presetId } });
    const lastScan = await this.prismaClient.qrScanEvent.findFirst({
      where: { presetId },
      orderBy: { createdAt: 'desc' },
    });

    const last7Days = await this.prismaClient.$queryRawUnsafe<
      {
        day: string;
        total: number;
      }[]
    >(
      `SELECT DATE("createdAt") as day, COUNT(*)::int as total FROM "QrScanEvent" WHERE "presetId" = $1 AND "createdAt" >= NOW() - INTERVAL '7 days' GROUP BY day ORDER BY day ASC`,
      presetId
    );

    const countsByDay = new Map(
      last7Days.map((row) => [new Date(row.day).toISOString().slice(0, 10), row.total])
    );
    const today = new Date();
    const sparkline: number[] = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      sparkline.push(countsByDay.get(key) ?? 0);
    }

    return {
      totalScans,
      lastScanAt: lastScan?.createdAt ?? null,
      sparkline,
    };
  }
}
