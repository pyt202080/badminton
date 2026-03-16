"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Bell, UserCircle } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-slate-100 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-black text-xl text-slate-900 tracking-tighter hover:scale-105 transition-transform" onClick={() => setMobileOpen(false)}>
            <span>우리만의 대회!</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/tournaments" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">
            대회 목록
          </Link>
          <Link href="/standings" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">
            랭킹
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="md:hidden p-1.5" onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? <X className="h-5 w-5 text-slate-900" /> : <Menu className="h-5 w-5 text-slate-900" />}
          </button>

          {isAdminPage ? (
            <div className="hidden md:flex items-center gap-2">
              <button className="relative p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-pink-500 rounded-full border border-white" />
              </button>
              <div className="h-6 w-[1px] bg-slate-100 mx-1" />
              <div className="flex items-center gap-2 pl-1">
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-900 leading-tight">마스터 관리자</p>
                  <p className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">A등급</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 overflow-hidden shadow-inner">
                  <UserCircle className="h-8 w-8 text-slate-400" />
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:inline-flex h-9 items-center justify-center rounded-lg bg-blue-600 px-4 text-xs font-black text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-500 hover:scale-105 active:scale-95 tracking-tighter uppercase"
            >
              로그인
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-slate-100 bg-white px-6 py-4 flex flex-col gap-4">
          <Link href="/tournaments" className="text-sm font-black uppercase tracking-widest text-slate-600 hover:text-blue-600 transition-colors py-2" onClick={() => setMobileOpen(false)}>
            대회 목록
          </Link>
          <Link href="/standings" className="text-sm font-black uppercase tracking-widest text-slate-600 hover:text-blue-600 transition-colors py-2" onClick={() => setMobileOpen(false)}>
            랭킹
          </Link>
          <div className="border-t border-slate-100 pt-4">
            <Link href="/login" className="flex h-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white" onClick={() => setMobileOpen(false)}>
              로그인
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
