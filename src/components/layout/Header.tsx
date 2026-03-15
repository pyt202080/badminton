import Link from 'next/link';
import { Trophy, Users, LayoutDashboard, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <Trophy className="h-6 w-6" />
            <span>Badminturn</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/tournaments" className="text-sm font-medium hover:text-primary transition-colors">
            대회 목록
          </Link>
          <Link href="/standings" className="text-sm font-medium hover:text-primary transition-colors">
            랭킹
          </Link>
          <Link href="/admin" className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
            <LayoutDashboard className="h-4 w-4" />
            관리자
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="md:hidden">
            <Menu className="h-6 w-6" />
          </button>
          <Link 
            href="/login" 
            className="hidden md:inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            로그인
          </Link>
        </div>
      </div>
    </header>
  );
}
