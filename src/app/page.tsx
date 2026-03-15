"use client";

import { motion } from "framer-motion";
import { Trophy, Zap, Shield, ChevronRight, Play } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
        {/* Background Patterns */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(to_right,#1e40af_1px,transparent_1px),linear-gradient(to_bottom,#1e40af_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-semibold text-primary mb-6 border border-primary/30">
              배드민턴 팀/대회 관리의 새로운 기준
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
              가장 스마트한 방법으로<br />
              <span className="text-primary">배드민턴 대회</span>를 완성하세요
            </h1>
            <p className="mx-auto max-w-2xl text-lg md:text-xl text-slate-400 mb-12 leading-relaxed">
              대진표 생성부터 실시간 스코어 중계까지, <br className="hidden md:block" />
              배드민턴 운영에 필요한 모든 과정을 터치 한 번으로 해결합니다.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/admin" 
                className="group flex h-14 items-center justify-center rounded-xl bg-primary px-8 text-lg font-bold text-white shadow-[0_0_20px_rgba(30,64,175,0.4)] transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
              >
                무료로 시작하기
                <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <button className="flex h-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 px-8 text-lg font-bold text-white transition-all hover:bg-white/10">
                <Play className="mr-2 h-5 w-5 fill-current" />
                둘러보기
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Summary */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "자동 대진표 생성",
                description: "참가자 수에 맞춰 최적화된 토너먼트 및 리그전 대진표를 즉시 생성합니다."
              },
              {
                icon: Trophy,
                title: "실시간 스코어보드",
                description: "관중과 선수들이 스마트폰으로 실시간 점수와 순위를 확인할 수 있습니다."
              },
              {
                icon: Shield,
                title: "팀 및 기록 관리",
                description: "동호회 회원 정보와 경기 통계를 체계적으로 관리하고 분석합니다."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-2xl border border-border p-8 bg-card shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
