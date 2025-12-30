'use client';

import { Button } from '@qr-generator/ui';
import { useSession, signIn, signOut } from 'next-auth/react';
import { UserCircle } from 'lucide-react';

export const UserMenu = () => {
  const { data, status } = useSession();

  if (status === 'loading') {
    return <div className="h-9 w-24 animate-pulse rounded-full bg-neutral-200" />;
  }

  if (!data?.user) {
    return (
      <Button variant="primary" onClick={() => signIn()}>
        Đăng nhập
      </Button>
    );
  }

  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-sm"
      onClick={() => signOut()}
    >
      <UserCircle className="h-5 w-5 text-blue-500" />
      {data.user.email ?? 'Người dùng'}
    </button>
  );
};
