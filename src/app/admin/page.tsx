"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Calendar,
  Plus,
  MapPin,
  Users,
  ChevronRight,
  Upload,
  X,
  ImageIcon,
  AlignLeft,
  Settings2,
  Lock,
  Globe,
  MessageCircle,
  RefreshCw,
  Clock,
  Share2,
  Check,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// ────────────────────────────────────────────────────────────
// 임시 데이터
// ────────────────────────────────────────────────────────────
const SPORTS = ["단식", "복식", "혼합복식"] as const;
const GRADES = ["A등급", "B등급", "C등급", "D등급", "초심"] as const;
const TEAM_COUNT_OPTIONS = [4, 8, 12, 16, 32, 64];
const eventKey = (sport: string, grade: string) => `${sport}_${grade}`;
const eventLabel = (sport: string, grade: string) => `${grade} ${sport}`;

const initialTournaments = [
  {
    id: "t1",
    name: "2025 봄맞이 배드민턴 오픈",
    description: "봄의 기운을 가득 담은 따뜻한 대회에 여러분을 초대합니다!",
    regStartDate: "2025-03-01",
    regEndDate: "2025-04-05",
    date: "2025-04-12",
    endDate: "2025-04-12",
    venue: "올림픽 체조경기장",
    grades: ["복식_A등급", "복식_B등급", "복식_C등급"],
    status: "진행중" as const,
    participants: 128,
    thumbnailUrl: null as string | null,
    posterUrl: null as string | null,
    isPrivate: false,
    pin: null as string | null,
    contact: "카카오톡 오픈채팅 : 봄맞이배드민턴",
  },
  {
    id: "t2",
    name: "2025 여름 챔피언십",
    description: "이 여름, 당신의 실력을 증명하세요. 최강자를 가립니다.",
    regStartDate: "2025-06-01",
    regEndDate: "2025-07-10",
    date: "2025-07-19",
    endDate: "2025-07-20",
    venue: "강남구 체육관",
    grades: ["단식_A등급", "복식_A등급", "복식_B등급", "혼합복식_A등급", "혼합복식_B등급"],
    status: "예정" as const,
    participants: 96,
    thumbnailUrl: null as string | null,
    posterUrl: null as string | null,
    isPrivate: true,
    pin: "482910" as string | null,
    contact: "카카오톡 ID : badminton2025",
  },
  {
    id: "t3",
    name: "2024 겨울 클럽 대항전",
    description: "클럽의 명예를 걸고 겨울의 끝을 장식할 치열한 대항전!",
    regStartDate: "2024-11-01",
    regEndDate: "2024-11-30",
    date: "2024-12-07",
    endDate: "2024-12-08",
    venue: "노원구 실내체육관",
    grades: ["복식_B등급", "복식_C등급", "혼합복식_B등급"],
    status: "종료" as const,
    participants: 64,
    thumbnailUrl: null as string | null,
    posterUrl: null as string | null,
    isPrivate: false,
    pin: null as string | null,
    contact: "전화 : 010-1234-5678",
  },
];

type Tournament = typeof initialTournaments[number];

const STATUS_STYLE = {
  진행중: "bg-emerald-50 text-emerald-700 border-emerald-200",
  예정: "bg-blue-50 text-blue-700 border-blue-200",
  종료: "bg-slate-100 text-slate-500 border-slate-200",
};

const STATUS_DOT = {
  진행중: "bg-emerald-500 animate-pulse",
  예정: "bg-blue-400",
  종료: "bg-slate-400",
};

// ────────────────────────────────────────────────────────────
// 이미지 업로드 컴포넌트
// ────────────────────────────────────────────────────────────
interface ImageUploaderProps {
  value: string | null;
  onChange: (url: string | null) => void;
}

function ImageUploader({ value, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      onChange(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="relative w-full">
      {value ? (
        // ── 미리보기 상태 ──
        <div className="relative w-full h-48 rounded-2xl overflow-hidden border-2 border-slate-100 group">
          <Image src={value} alt="이미지 미리보기" fill className="object-cover" />
          {/* 오버레이 버튼 */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-xl text-sm font-black text-slate-900 hover:bg-slate-50 transition-colors shadow-md"
            >
              <Upload className="h-3.5 w-3.5" />
              이미지 변경
            </button>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="flex items-center gap-1.5 px-4 py-2 bg-red-500 rounded-xl text-sm font-black text-white hover:bg-red-600 transition-colors shadow-md"
            >
              <X className="h-3.5 w-3.5" />
              삭제
            </button>
          </div>
          {/* 삭제 버튼 (항상 노출) */}
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        // ── 업로드 영역 ──
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="w-full h-48 rounded-2xl border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50 hover:bg-blue-50/40 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer group"
        >
          <div className="h-12 w-12 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center shadow-sm group-hover:border-blue-200 group-hover:shadow-md transition-all">
            <ImageIcon className="h-6 w-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
          </div>
          <div className="text-center">
            <p className="text-sm font-black text-slate-600 group-hover:text-blue-600 transition-colors">클릭하거나 드래그해서 이미지 추가</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">JPG, PNG, WEBP</p>
          </div>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// 생성 폼 상태 타입
// ────────────────────────────────────────────────────────────
interface FormState {
  name: string;
  venue: string;
  regStartDate: string;
  regEndDate: string;
  date: string;
  endDate: string;
  description: string;
  thumbnailUrl: string | null;
  posterUrl: string | null;
  grades: string[];
  teamCounts: Record<string, string>;
  isPrivate: boolean;
  pin: string;
  contact: string;
}

const generatePin = (existing: string[]): string => {
  let pin: string;
  do {
    pin = String(Math.floor(100000 + Math.random() * 900000));
  } while (existing.includes(pin));
  return pin;
};

const defaultForm = (existingPins: string[] = []): FormState => ({
  name: "",
  venue: "",
  regStartDate: "",
  regEndDate: "",
  date: "",
  endDate: "",
  description: "",
  thumbnailUrl: null,
  posterUrl: null,
  grades: [],
  teamCounts: {},
  isPrivate: false,
  pin: generatePin(existingPins),
  contact: "",
});

// ────────────────────────────────────────────────────────────
// 메인 페이지
// ────────────────────────────────────────────────────────────
export default function AdminMainPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>(initialTournaments);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/tournaments/${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const existingPins = tournaments.filter((t) => t.pin).map((t) => t.pin as string);
  const [form, setForm] = useState<FormState>(defaultForm(existingPins));

  const [openSports, setOpenSports] = useState<string[]>(["단식", "복식", "혼합복식"]);

  const toggleSportOpen = (sport: string) => {
    setOpenSports((prev) =>
      prev.includes(sport) ? prev.filter((s) => s !== sport) : [...prev, sport]
    );
  };

  const toggleEvent = (key: string) => {
    setForm((prev) => {
      const has = prev.grades.includes(key);
      const newTeamCounts = { ...prev.teamCounts };
      if (has) delete newTeamCounts[key];
      else newTeamCounts[key] = "8";
      return {
        ...prev,
        grades: has ? prev.grades.filter((g) => g !== key) : [...prev.grades, key],
        teamCounts: newTeamCounts,
      };
    });
  };

  const handleCreate = () => {
    if (!form.name.trim() || !form.venue.trim() || !form.date || form.grades.length === 0 || !form.thumbnailUrl) return;
    const newTournament: Tournament = {
      id: `t${Date.now()}`,
      name: form.name.trim(),
      venue: form.venue.trim(),
      regStartDate: form.regStartDate,
      regEndDate: form.regEndDate,
      date: form.date,
      endDate: form.endDate || form.date,
      description: form.description.trim(),
      thumbnailUrl: form.thumbnailUrl,
      posterUrl: form.posterUrl,
      grades: form.grades,
      status: "예정",
      participants: 0,
      isPrivate: form.isPrivate,
      pin: form.isPrivate ? form.pin : null,
      contact: form.contact.trim(),
    };
    setTournaments((prev) => {
      const updated = [newTournament, ...prev];
      const newPins = updated.filter((t) => t.pin).map((t) => t.pin as string);
      setForm(defaultForm(newPins));
      return updated;
    });
    setIsCreateOpen(false);
  };

  const counts = {
    진행중: tournaments.filter((t) => t.status === "진행중").length,
    예정: tournaments.filter((t) => t.status === "예정").length,
    종료: tournaments.filter((t) => t.status === "종료").length,
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* ── 헤더 ── */}
      <div className="bg-white border-b border-slate-100 px-6 py-5 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
            <Trophy className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-900 leading-none">대회 관리</h1>
            <p className="text-xs text-slate-400 font-medium mt-0.5">총 {tournaments.length}개 대회</p>
          </div>
        </div>
        <Button
          onClick={() => setIsCreateOpen(true)}
          className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm flex items-center gap-1.5 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          새 대회 만들기
        </Button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* ── 요약 카드 ── */}
        <div className="grid grid-cols-3 gap-4">
          {(["진행중", "예정", "종료"] as const).map((status) => (
            <div key={status} className="rounded-2xl bg-white border-2 border-white shadow-sm p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={cn("h-2 w-2 rounded-full", STATUS_DOT[status])} />
                <span className="text-xs font-black text-slate-500 uppercase">{status}</span>
              </div>
              <p className="text-3xl font-black text-slate-900">{counts[status]}</p>
            </div>
          ))}
        </div>

        {/* ── 대회 목록 ── */}
        <div className="space-y-3">
          {tournaments.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
            >
              <div className="group rounded-2xl bg-white border-2 border-white hover:border-blue-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex">
                {/* 이미지 영역 */}
                <Link href={`/admin/${t.id}`} className="w-36 shrink-0 bg-slate-100 relative block">
                  {t.thumbnailUrl ? (
                    <Image src={t.thumbnailUrl} alt={t.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Trophy className="h-8 w-8 text-slate-300" />
                    </div>
                  )}
                </Link>

                {/* 콘텐츠 */}
                <div className="flex-1 min-w-0 p-5 flex items-center gap-4">
                  <Link href={`/admin/${t.id}`} className="flex-1 min-w-0 block">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge className={cn("text-[10px] font-black border rounded-lg px-2 py-0.5 leading-none", STATUS_STYLE[t.status])}>
                        <span className={cn("h-1.5 w-1.5 rounded-full mr-1 inline-block", STATUS_DOT[t.status])} />
                        {t.status}
                      </Badge>
                      {t.isPrivate ? (
                        <span className="flex items-center gap-1 text-[10px] font-black bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-lg">
                          <Lock className="h-2.5 w-2.5" />
                          PIN 대회
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-black bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-lg">
                          <Globe className="h-2.5 w-2.5" />
                          공개
                        </span>
                      )}
                    </div>
                    <h2 className="font-black text-slate-900 text-base truncate">{t.name}</h2>
                    {t.description && (
                      <p className="text-xs text-slate-400 font-medium truncate mt-0.5">{t.description}</p>
                    )}
                    <div className="flex items-center gap-4 mt-2.5 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-slate-500 font-bold">
                        <Calendar className="h-3 w-3" />
                        {t.date}{t.endDate && t.endDate !== t.date ? ` ~ ${t.endDate}` : ""}
                      </span>
                      {t.venue && (
                        <span className="flex items-center gap-1 text-xs text-slate-500 font-bold">
                          <MapPin className="h-3 w-3" />
                          {t.venue}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-slate-500 font-bold">
                        <Users className="h-3 w-3" />
                        {t.participants}명
                      </span>
                    </div>
                    <div className="flex gap-1 mt-2.5 flex-wrap">
                      {t.grades.map((g) => (
                        <span key={g} className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-lg">
                          {eventLabel(g.split("_")[0], g.split("_")[1])}
                        </span>
                      ))}
                    </div>
                    {t.contact && (
                      <div className="flex items-center gap-1 mt-2">
                        <MessageCircle className="h-3 w-3 text-slate-400" />
                        <span className="text-xs text-slate-400 font-medium">{t.contact}</span>
                      </div>
                    )}
                  </Link>

                  {/* 우측 액션 영역 */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {/* 공유 버튼 */}
                    <button
                      onClick={(e) => handleCopyLink(e, t.id)}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-black transition-all",
                        copiedId === t.id
                          ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                          : "border-slate-100 bg-white text-slate-500 hover:border-blue-200 hover:text-blue-600"
                      )}
                    >
                      {copiedId === t.id ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                      {copiedId === t.id ? "복사됨" : "링크 공유"}
                    </button>

                    {/* PIN 표시 */}
                    {t.isPrivate && t.pin && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border-2 border-blue-100">
                        <Lock className="h-3 w-3 text-blue-400" />
                        <span className="text-xs font-black text-blue-600 tracking-widest">{t.pin}</span>
                      </div>
                    )}

                    <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-blue-400 transition-colors mt-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ────────────────────────────────────────────────────
          대회 생성 다이얼로그
      ──────────────────────────────────────────────────── */}
      <Dialog open={isCreateOpen} onOpenChange={(o) => { setIsCreateOpen(o); if (!o) setForm(defaultForm(existingPins)); }}>
        <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-100 sticky top-0 bg-white z-10 rounded-t-2xl">
            <DialogTitle className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Plus className="h-5 w-5 text-blue-500" />
              새 대회 만들기
            </DialogTitle>
          </DialogHeader>

          <div className="px-8 py-6 space-y-6">

            {/* 1. 대회명 + 장소 */}
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5 text-slate-400" />
                  대회명 <span className="text-red-400">*</span>
                </Label>
                <Input
                  placeholder="예) 2025 봄맞이 배드민턴 오픈"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  장소 <span className="text-red-400">*</span>
                </Label>
                <Input
                  placeholder="예) 올림픽 체조경기장"
                  value={form.venue}
                  onChange={(e) => setForm((p) => ({ ...p, venue: e.target.value }))}
                  className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
                />
              </div>
            </div>

            {/* 2. 모집기간 */}
            <div className="space-y-2">
              <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                모집기간 <span className="text-red-400">*</span>
              </Label>
              <div className="grid grid-cols-2 gap-5">
                <Input
                  type="date"
                  placeholder="모집 시작일"
                  value={form.regStartDate}
                  onChange={(e) => setForm((p) => ({ ...p, regStartDate: e.target.value }))}
                  className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
                />
                <Input
                  type="date"
                  placeholder="모집 종료일"
                  value={form.regEndDate}
                  min={form.regStartDate}
                  onChange={(e) => setForm((p) => ({ ...p, regEndDate: e.target.value }))}
                  className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
                />
              </div>
            </div>

            {/* 3. 대회일자 */}
            <div className="space-y-2">
              <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                대회일자 <span className="text-red-400">*</span>
              </Label>
              <div className="grid grid-cols-2 gap-5">
                <Input
                  type="date"
                  placeholder="대회 시작일"
                  value={form.date}
                  min={form.regEndDate}
                  onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                  className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
                />
                <Input
                  type="date"
                  placeholder="대회 종료일"
                  value={form.endDate}
                  min={form.date}
                  onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
                  className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
                />
              </div>
            </div>

            {/* 4. 공개 설정 */}
            <div className="space-y-2">
              <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                공개 설정 <span className="text-red-400">*</span>
              </Label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isPrivate: false }))}
                  className={cn(
                    "flex flex-1 items-center gap-2.5 rounded-xl border-2 px-4 py-3 transition-all",
                    !form.isPrivate ? "border-emerald-400 bg-emerald-50" : "border-slate-100 bg-slate-50 hover:border-slate-200"
                  )}
                >
                  <Globe className={cn("h-5 w-5 shrink-0", !form.isPrivate ? "text-emerald-600" : "text-slate-400")} />
                  <div className="text-left">
                    <p className={cn("text-sm font-black", !form.isPrivate ? "text-emerald-700" : "text-slate-600")}>공개</p>
                    <p className="text-[11px] text-slate-400 font-medium">누구나 참가 가능</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isPrivate: true }))}
                  className={cn(
                    "flex flex-1 items-center gap-2.5 rounded-xl border-2 px-4 py-3 transition-all",
                    form.isPrivate ? "border-blue-400 bg-blue-50" : "border-slate-100 bg-slate-50 hover:border-slate-200"
                  )}
                >
                  <Lock className={cn("h-5 w-5 shrink-0", form.isPrivate ? "text-blue-600" : "text-slate-400")} />
                  <div className="text-left">
                    <p className={cn("text-sm font-black", form.isPrivate ? "text-blue-700" : "text-slate-600")}>PIN 대회</p>
                    <p className="text-[11px] text-slate-400 font-medium">PIN 번호로 참가 제한</p>
                  </div>
                </button>
                {form.isPrivate && (
                  <div className="flex items-center gap-3 rounded-xl bg-blue-50 border-2 border-blue-100 px-4 py-3 min-w-[160px]">
                    <div className="flex-1">
                      <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-0.5">PIN 번호</p>
                      <p className="text-xl font-black text-blue-700 tracking-[0.25em]">{form.pin}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, pin: generatePin(existingPins) }))}
                      className="p-1.5 rounded-lg hover:bg-blue-100 text-blue-400 hover:text-blue-600 transition-colors"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 5. 문의 방법 */}
            <div className="space-y-2">
              <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                <MessageCircle className="h-3.5 w-3.5 text-slate-400" />
                문의 방법
                <span className="text-slate-400 font-medium text-xs">(선택)</span>
              </Label>
              <Input
                placeholder="예) 카카오톡 ID : badminton2025 / 오픈채팅 : https://..."
                value={form.contact}
                onChange={(e) => setForm((p) => ({ ...p, contact: e.target.value }))}
                className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all"
              />
            </div>

            {/* 6. 대회 문구 */}
            <div className="space-y-2">
              <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                <AlignLeft className="h-3.5 w-3.5 text-slate-400" />
                대회 문구
                <span className="text-slate-400 font-medium text-xs">(선택)</span>
              </Label>
              <Textarea
                placeholder="참가자들에게 전달할 대회 소개 문구를 입력하세요."
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className="rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-400 transition-all resize-none min-h-[90px]"
              />
            </div>

            {/* 7. 썸네일 + 상세 이미지 */}
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                  <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                  썸네일 <span className="text-red-400">*</span>
                </Label>
                <p className="text-xs text-slate-400 font-medium">목록 카드에 표시되는 대표 이미지입니다</p>
                <ImageUploader
                  value={form.thumbnailUrl}
                  onChange={(url) => setForm((p) => ({ ...p, thumbnailUrl: url }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                  <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                  상세 이미지
                  <span className="text-slate-400 font-medium text-xs">(선택)</span>
                </Label>
                <p className="text-xs text-slate-400 font-medium">대회 상세 페이지에 표시될 포스터 이미지입니다</p>
                <ImageUploader
                  value={form.posterUrl}
                  onChange={(url) => setForm((p) => ({ ...p, posterUrl: url }))}
                />
              </div>
            </div>

            {/* 8. 종목 / 급수 선택 */}
            <div className="space-y-3">
              <Label className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                <Settings2 className="h-3.5 w-3.5 text-slate-400" />
                종목 · 급수 선택 <span className="text-red-400">*</span>
              </Label>
              <div className="rounded-2xl border-2 border-slate-100 overflow-hidden divide-y divide-slate-100">
                {SPORTS.map((sport) => {
                  const isOpen = openSports.includes(sport);
                  const selectedCount = form.grades.filter((g) => g.startsWith(`${sport}_`)).length;
                  return (
                    <div key={sport}>
                      {/* 종목 헤더 */}
                      <button
                        type="button"
                        onClick={() => toggleSportOpen(sport)}
                        className="w-full flex items-center gap-3 px-4 py-3.5 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                      >
                        <ChevronRight className={cn("h-4 w-4 text-slate-400 transition-transform", isOpen && "rotate-90")} />
                        <span className="flex-1 text-sm font-black text-slate-700">{sport}</span>
                        {selectedCount > 0 && (
                          <span className="text-xs font-black text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                            {selectedCount}개 선택
                          </span>
                        )}
                      </button>
                      {/* 급수 목록 */}
                      {isOpen && (
                        <div className="divide-y divide-slate-100 bg-white">
                          {GRADES.map((grade) => {
                            const key = eventKey(sport, grade);
                            const checked = form.grades.includes(key);
                            return (
                              <div key={key} className="pl-10 pr-4 py-3 flex items-center gap-3">
                                <Checkbox
                                  id={key}
                                  checked={checked}
                                  onCheckedChange={() => toggleEvent(key)}
                                  className="rounded-md"
                                />
                                <label htmlFor={key} className="flex-1 text-sm font-bold text-slate-600 cursor-pointer">
                                  {grade}
                                </label>
                                {checked && (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs text-slate-400 font-bold">모집</span>
                                    <select
                                      value={form.teamCounts[key] ?? "8"}
                                      onChange={(e) => setForm((p) => ({ ...p, teamCounts: { ...p.teamCounts, [key]: e.target.value } }))}
                                      className="h-8 rounded-xl border-2 border-slate-100 bg-white font-black text-sm text-slate-700 px-2 focus:border-blue-400 outline-none transition-all cursor-pointer"
                                    >
                                      {TEAM_COUNT_OPTIONS.map((n) => (
                                        <option key={n} value={String(n)}>{n}팀</option>
                                      ))}
                                    </select>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 하단 버튼 */}
          <div className="px-6 pb-6 flex items-center justify-end gap-3 sticky bottom-0 bg-white border-t border-slate-100 pt-4">
            <Button
              variant="ghost"
              onClick={() => { setIsCreateOpen(false); setForm(defaultForm(existingPins)); }}
              className="h-10 px-5 rounded-xl font-black text-slate-500 hover:bg-slate-100"
            >
              취소
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!form.name.trim() || !form.venue.trim() || !form.date || form.grades.length === 0 || !form.thumbnailUrl}
              className="h-10 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black shadow-sm disabled:opacity-40"
            >
              대회 만들기
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
