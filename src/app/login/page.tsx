"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, ArrowRight, Loader2, Crown, Users, ChevronLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Role = "organizer" | "participant" | null;

const ROLES = [
  {
    id: "organizer" as Role,
    label: "주최자",
    desc: "대회를 만들고\n운영하는 플레이어",
    icon: Crown,
    image: "/images/gamified/organizer.png",
    color: "from-blue-600 to-indigo-600",
    badge: "bg-blue-50 text-blue-600 border-blue-100",
    redirect: "/admin",
  },
  {
    id: "participant" as Role,
    label: "참가자",
    desc: "대회에 참가하는\n챌린저 플레이어",
    icon: Users,
    image: "/images/gamified/mascot.png",
    color: "from-purple-600 to-pink-500",
    badge: "bg-purple-50 text-purple-600 border-purple-100",
    redirect: "/participant",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>(null);
  const [loading, setLoading] = useState(false);

  const selected = ROLES.find((r) => r.id === role);

  const handleLogin = useCallback(() => {
    if (loading || !selected) return;
    setLoading(true);
    setTimeout(() => {
      router.push(selected.redirect);
    }, 1200);
  }, [loading, selected, router]);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full flex items-center justify-center overflow-hidden bg-[#F8FAFC] py-12 px-4">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-400/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-400/10 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[520px]"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-10 text-center">
          <p className="text-sm font-bold text-slate-400 mb-1">누구나 손쉽게 대회를 주최해보자</p>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">
            우리만의 대회!
          </h1>
        </div>

        <AnimatePresence mode="wait">
          {!role ? (
            /* Step 1: Role Selection */
            <motion.div
              key="role-select"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <p className="text-xs font-bold text-slate-400 text-center mb-5">
                어떤 역할로 로그인하시나요?
              </p>
              <div className="grid grid-cols-2 gap-5">
                {ROLES.map((r) => (
                  <motion.button
                    key={String(r.id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setRole(r.id)}
                    className="group relative flex flex-col items-center gap-3 rounded-3xl border-2 border-slate-100 bg-white pt-6 pb-7 px-6 text-center transition-all hover:border-slate-200 hover:shadow-lg shadow-sm overflow-hidden"
                  >
                    <div className="relative w-36 h-36">
                      <Image src={r.image} alt={r.label} fill className="object-contain drop-shadow-lg" />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-slate-900">{r.label}</p>
                      <p className="mt-1.5 text-sm text-slate-400 font-medium leading-relaxed whitespace-pre-line">
                        {r.desc}
                      </p>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="h-4 w-4 text-slate-300" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Step 2: Login Form */
            <motion.div
              key="login-form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              {/* Back + role badge */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => { setRole(null); setLoading(false); }}
                  className="flex items-center gap-1 text-sm font-bold text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  역할 변경
                </button>

                {(() => {
                  const SelectedIcon = selected!.icon;
                  return (
                    <div className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${selected!.badge}`}>
                      <SelectedIcon className="h-3.5 w-3.5" />
                      <span className="text-xs font-black">{selected!.label}로 로그인</span>
                    </div>
                  );
                })()}
              </div>

              <div className="rounded-3xl border-2 border-slate-100 bg-white p-8 shadow-sm space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold text-slate-500">이메일</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      className="h-12 pl-11 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/5 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs font-bold text-slate-500">비밀번호</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="h-12 pl-11 bg-slate-50 border-2 border-slate-100 rounded-xl text-sm font-bold placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/5 transition-all"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleLogin}
                  className={`w-full h-14 rounded-xl text-white text-base font-black shadow-[0_6px_0_rgba(0,0,0,0.15)] active:translate-y-1 active:shadow-none transition-all bg-gradient-to-r ${selected!.color} hover:opacity-90`}
                  disabled={loading}
                >
                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>로그인 중...</span>
                      </motion.div>
                    ) : (
                      <span key="text" className="flex items-center gap-2">
                        로그인 <ArrowRight className="h-5 w-5" />
                      </span>
                    )}
                  </AnimatePresence>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom links */}
        <div className="mt-8 flex justify-center items-center gap-6">
          <Link href="/" className="text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">메인으로</Link>
          <div className="h-1.5 w-1.5 rounded-full bg-slate-200" />
          <button className="text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">회원가입</button>
        </div>
      </motion.div>
    </div>
  );
}
