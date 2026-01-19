import Link from 'next/link';
import { BookHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-primary hover:opacity-80 transition-opacity", className)} aria-label="DiscoverHub Homepage">
      <BookHeart className="h-7 w-7" />
      <span className="text-2xl font-bold font-headline tracking-wide">DiscoverHub</span>
    </Link>
  );
}
