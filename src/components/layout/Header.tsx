'use client';

import Link from 'next/link';
import { LoadingIndicator } from './LoadingIndicator';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-primary hover:opacity-80 transition-opacity">
          Podcaster Pro
        </Link>
        <LoadingIndicator />
      </div>
    </header>
  );
}
