"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Menu, Bell, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-slate-100 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-black text-xl text-slate-900 tracking-tighter hover:scale-105 transition-transform">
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
          <Link href="/admin" className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all hover:scale-105 ${isAdminPage ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}>
            <LayoutDashboard className="h-3.5 w-3.5" />
            관리자 센터
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="md:hidden">
            <Menu className="h-5 w-5 text-slate-900" />
          </button>

          {isAdminPage ? (
            /* Authenticated Admin Header Items */
            <div className="flex items-center gap-2">
              <button className="relative p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-pink-500 rounded-full border border-white" />
              </button>
              <div className="h-6 w-[1px] bg-slate-100 mx-1 hidden sm:block" />
              <div className="flex items-center gap-2 pl-1">
                 <div className="text-right hidden sm:block">
                    <p className="text-[10px] font-black text-slate-900 leading-tight">마스터 관리자</p>
                    <p className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">A등급</p>
                 </div>
                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 overflow-hidden shadow-inner">
                    <UserCircle className="h-8 w-8 text-slate-400" />
                 </div>
              </div>
            </div>
          ) : (
            /* Guest / Login Header Items */
            <Link 
              href="/login" 
              className="hidden md:inline-flex h-9 items-center justify-center rounded-lg bg-blue-600 px-4 text-xs font-black text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-500 hover:scale-105 active:scale-95 tracking-tighter uppercase"
            >
              로그인
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
