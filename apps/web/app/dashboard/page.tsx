'use client';

import useSWR from 'swr';
import { useSession, signIn } from 'next-auth/react';
import { api } from '@/lib/api';
import { Loader2 } from 'lucide-react';
import { Header } from '@/components/header';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { data, error, isLoading } = useSWR(
    session?.apiToken ? ['presets', session.apiToken] : null,
    ([, token]) => api.listPresets(token)
  );

  if (status === 'loading') {
    return (
      <>
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center text-neutral-500">
          <Loader2 className="h-5 w-5 animate-spin" /> Đang tải...
        </div>
      </>
    );
  }

  if (!session) {
    return (
      <>
        <Header />
        <div className="mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4">
          <p className="text-lg font-semibold text-neutral-800">Cần đăng nhập để xem dashboard</p>
          <button
            type="button"
            className="rounded-full bg-blue-600 px-6 py-2 text-white"
            onClick={() => signIn()}
          >
            Đăng nhập
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">QR Analytics Dashboard</h1>
        <p className="text-sm text-neutral-500">
          Theo dõi lượt quét và trạng thái của từng QR bạn đã lưu.
        </p>
      </div>

      {isLoading && (
        <div className="flex items-center gap-2 text-neutral-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Đang tải dữ liệu...
        </div>
      )}
      {error && <p className="text-red-500">Không thể tải dữ liệu.</p>}

      {!isLoading && data && (
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead className="bg-neutral-50 text-left text-xs font-semibold uppercase text-neutral-500">
              <tr>
                <th className="px-4 py-3">Tên preset</th>
                <th className="px-4 py-3">Payload</th>
                <th className="px-4 py-3">Lượt quét</th>
                <th className="px-4 py-3">Lần quét gần nhất</th>
                <th className="px-4 py-3">Cập nhật</th>
                <th className="px-4 py-3">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {data.map((preset) => (
                <tr key={preset.id} className="border-t border-neutral-100">
                  <td className="px-4 py-3 font-semibold text-neutral-800">{preset.name}</td>
                  <td className="px-4 py-3 text-neutral-600">{preset.payload}</td>
                  <td className="px-4 py-3">
                    {preset.analytics?.totalScans ?? 0}
                  </td>
                  <td className="px-4 py-3 text-neutral-600">
                    {preset.analytics?.lastScanAt
                      ? new Date(preset.analytics.lastScanAt).toLocaleString('vi-VN')
                      : 'Chưa có'}
                  </td>
                  <td className="px-4 py-3 text-neutral-500">
                    {new Date(preset.updatedAt).toLocaleString('vi-VN')}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="text-sm font-medium text-blue-600 hover:underline"
                      onClick={() => router.push(`/?preset=${preset.id}`)}
                    >
                      Chỉnh sửa
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-center text-neutral-500" colSpan={6}>
                    Chưa có preset nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      </main>
    </>
  );
}
