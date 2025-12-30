'use client';

import { useEffect, useState } from 'react';
import { LineChart, Loader2 } from 'lucide-react';
import { useDesignerStore } from '@/store/designer-store';
import { api } from '@/lib/api';
import { useSession, signIn } from 'next-auth/react';

export const AnalyticsPanel = () => {
  const { data: session } = useSession();
  const { analytics, presetId, setAnalytics } = useDesignerStore((state) => ({
    analytics: state.analytics,
    presetId: state.presetId,
    setAnalytics: state.setAnalytics
  }));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!presetId) {
      setAnalytics({ totalScans: 0, sparkline: [0, 0, 0, 0, 0, 0, 0], lastScanAt: undefined });
      setLoading(false);
      setError(null);
      return;
    }
    if (!session?.apiToken) {
      setError('Cần đăng nhập để xem analytics');
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .getAnalytics(presetId, session.apiToken)
      .then((result) => {
        if (!cancelled) {
          setAnalytics(result);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Không thể tải analytics');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [presetId, session?.apiToken, setAnalytics]);

  return (
    <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-neutral-500">Tổng lượt quét</p>
          <p className="text-3xl font-bold text-neutral-900">{analytics.totalScans}</p>
        </div>
        <LineChart className="h-6 w-6 text-blue-500" />
      </header>
      {!presetId && (
        <p className="text-xs text-neutral-500">
          Lưu hoặc chọn một preset để xem thống kê lượt quét.
        </p>
      )}
      {presetId && !session?.apiToken && (
        <button
          type="button"
          className="text-xs text-blue-600 underline"
          onClick={() => signIn()}
        >
          Đăng nhập để tải analytics
        </button>
      )}
      {presetId && loading && (
        <p className="flex items-center gap-2 text-xs text-neutral-500">
          <Loader2 className="h-3 w-3 animate-spin" /> Đang cập nhật dữ liệu...
        </p>
      )}
      {presetId && error && <p className="text-xs text-red-500">{error}</p>}
      <p className="text-xs text-neutral-500">
        Lần quét gần nhất:{' '}
        {analytics.lastScanAt
          ? new Date(analytics.lastScanAt).toLocaleString('vi-VN')
          : 'Chưa có dữ liệu'}
      </p>
      <div className="flex items-end gap-1">
        {analytics.sparkline.map((value, idx) => (
          <span
            key={`spark-${idx}`}
            className="w-full rounded-t bg-blue-200"
            style={{ height: `${Math.max(value, 1) * 6}px` }}
          />
        ))}
      </div>
    </section>
  );
};
