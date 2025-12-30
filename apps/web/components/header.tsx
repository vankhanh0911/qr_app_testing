'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { UserMenu } from './auth/user-menu';

export const Header = () => (
  <header className="flex items-center justify-between border-b border-neutral-200 bg-white/70 p-4 backdrop-blur">
    <div className="flex items-center gap-6">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles className="h-5 w-5 text-blue-500" />
        QR Generator Studio
      </Link>
      <nav className="flex items-center gap-4 text-sm text-neutral-600">
        <Link href="/" className="hover:text-neutral-900">
          Setting
        </Link>
        <Link href="/dashboard" className="hover:text-neutral-900">
          Dashboard
        </Link>
      </nav>
    </div>
    <div className="flex items-center gap-3">
      <ThemeToggle />
      <UserMenu />
    </div>
  </header>
);
