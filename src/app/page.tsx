"use client";

import { motion } from "framer-motion";
import { Trophy, Zap, Shield, ChevronRight, Play, Star, Target, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col bg-[#F8FAFC] overflow-hidden min-h-screen">
      {/* Hero Section - Compact */}
      <section className="relative min-h-[70vh] flex items-center justify-center py-12 px-4 overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-40">
             <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-blue-400/10 blur-[120px]" />
             <div className="absolute bottom-[10%] right-[5%] w-[35vw] h-[35vw] rounded-full bg-purple-400/10 blur-[100px]" />
        </div>

        <div className="container relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-bold text-blue-600 mb-6">
              <Zap className="h-3.5 w-3.5 fill-current" />
              <span>LEVEL UP YOUR GAME!</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 mb-6 leading-tight">
              우리만의 대회!<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">
                누구나 직접 열다
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 mb-8 max-w-lg font-medium leading-relaxed">
              지루한 엑셀은 이제 그만! 전설적인 대회를 만드는<br className="hidden md:block" /> 
              가장 짜릿하고 확실한 방법을 만나보세요.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link 
                href="/admin" 
                className="group relative flex h-14 items-center justify-center rounded-xl bg-blue-600 px-8 text-lg font-black text-white shadow-lg transition-all hover:bg-blue-500 hover:scale-[1.03] active:scale-95"
              >
                지금 참가하기
                <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              
              <button className="flex h-14 items-center justify-center rounded-xl bg-white border-2 border-slate-100 px-8 text-lg font-black text-slate-900 transition-all hover:bg-slate-50 group shadow-sm">
                <Play className="mr-2 h-5 w-5 fill-blue-600 text-blue-600" />
                튜토리얼
              </button>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex justify-center items-end"
          >
            <div className="relative w-full max-w-[500px] h-[480px]">
              {/* 주최자 - 왼쪽 뒤 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="absolute bottom-0 left-0 w-[72%] h-[95%]"
              >
                <Image
                  src="/images/gamified/organizer.png"
                  alt="주최자"
                  fill
                  className="object-contain object-bottom drop-shadow-xl"
                  priority
                />
              </motion.div>

              {/* 참가자 - 오른쪽 앞 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="absolute bottom-0 right-0 w-[72%] h-full z-10"
              >
                <Image
                  src="/images/gamified/mascot.png"
                  alt="참가자"
                  fill
                  className="object-contain object-bottom drop-shadow-2xl"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Quests - Compact */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 mb-4 tracking-tight">우리만의 대회의 핵심 기능</h2>
            <p className="text-slate-500 text-base font-medium">누구나 손쉽게 대회를 열 수 있도록 필요한 모든 것을 담았습니다</p>
        </div>
        
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: "손쉬운 대회 개최",
                description: "복잡한 준비 없이 누구나 우리 동네 대회를 직접 만들고 운영할 수 있습니다.",
                color: "from-orange-500 to-yellow-400",
              },
              {
                icon: Zap,
                title: "자동 대진표 생성",
                description: "복잡한 대진 구성도 버튼 하나로 끝. 참가자 수에 맞게 자동으로 완성됩니다.",
                color: "from-blue-500 to-cyan-400",
              },
              {
                icon: Target,
                title: "편리한 대회 진행",
                description: "코트 배정부터 결과 입력까지, 대회 운영의 모든 흐름을 한 화면에서 관리합니다.",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: Trophy,
                title: "실시간 진행 상황 공유",
                description: "참가자 누구나 대회 진행 상황을 실시간으로 확인할 수 있습니다.",
                color: "from-emerald-500 to-teal-400",
              },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                className="group relative h-full"
              >
                <div className="relative rounded-3xl border-2 border-slate-50 bg-white p-8 shadow-sm hover:shadow-md transition-all h-full">
                   <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-white shadow-md`}>
                     <feature.icon className="h-7 w-7 fill-white/10" />
                   </div>
                   
                   <h3 className="text-xl font-black text-slate-900 mb-3 uppercase tracking-tight">{feature.title}</h3>
                   <p className="text-sm text-slate-500 leading-relaxed font-medium">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
