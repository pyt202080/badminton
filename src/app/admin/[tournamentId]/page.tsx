"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trophy, 
  Users, 
  Calendar, 
  Plus, 
  ArrowUpRight, 
  Clock,
  ChevronRight,
  TrendingUp,
  LayoutDashboard,
  Zap,
  Star,
  Target,
  Crown,
  Sparkles,
  ShieldAlert,
  Medal,
  UserCircle,
  MapPin,
  Coins,
  Activity,
  MessageSquare,
  Share2,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  BarChart3
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { BracketView, type Match } from "@/components/admin/BracketView";
import { CheckCircle2, MessageCircle, Lock } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdminDashboard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [participantSearch, setParticipantSearch] = useState("");
  const [participantGradeFilter, setParticipantGradeFilter] = useState("전체");
  const [notices, setNotices] = useState([
    "오후 1시부터 브레이크 타임입니다.",
    "4번 코트 조명 수리 완료되었습니다.",
    "대회 규정 7조 2항을 확인하세요.",
  ]);
  const [noticeInput, setNoticeInput] = useState("");
  const [expandedNotices, setExpandedNotices] = useState<Set<number>>(new Set());
  const [isBracketOpen, setIsBracketOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState("A등급 (복식)");
  const [isCourtDialogOpen, setIsCourtDialogOpen] = useState(false);
  const [isBracketSelectOpen, setIsBracketSelectOpen] = useState(false);
  const [editingCourtId, setEditingCourtId] = useState<number | null>(null);
  const [courtForm, setCourtForm] = useState({ courtName: "", grade: "", matchId: "", startTime: "" });
  const [sendKakao, setSendKakao] = useState(false);

  const openCourtDialog = (courtId: number | null, prefilledName = "") => {
    setEditingCourtId(courtId);
    setCourtForm({ courtName: prefilledName, grade: "", matchId: "", startTime: "" });
    setIsCourtDialogOpen(true);
  };

  // 급수별 팀 데이터
  const gradeTeams: Record<string, { id: string; name: string; players: string[] }[]> = {
    "A등급 (복식)": [
      { id: "A1", name: "박철수/김영희",  players: ["박철수", "김영희"] },
      { id: "A2", name: "이민준/한지민",  players: ["이민준", "한지민"] },
      { id: "A3", name: "최승우/강하은",  players: ["최승우", "강하은"] },
      { id: "A4", name: "정대훈/오수연",  players: ["정대훈", "오수연"] },
      { id: "A5", name: "김태양/박민지",  players: ["김태양", "박민지"] },
      { id: "A6", name: "류승민/이수아",  players: ["류승민", "이수아"] },
      { id: "A7", name: "강동원/최예진",  players: ["강동원", "최예진"] },
      { id: "A8", name: "윤성호/임나연",  players: ["윤성호", "임나연"] },
    ],
    "B등급 (복식)": [
      { id: "B1", name: "신동혁/김보라",  players: ["신동혁", "김보라"] },
      { id: "B2", name: "이준호/박채원",  players: ["이준호", "박채원"] },
      { id: "B3", name: "황민수/최지우",  players: ["황민수", "최지우"] },
      { id: "B4", name: "조성현/안유진",  players: ["조성현", "안유진"] },
      { id: "B5", name: "배진호/김소희",  players: ["배진호", "김소희"] },
      { id: "B6", name: "문성훈/이다인",  players: ["문성훈", "이다인"] },
      { id: "B7", name: "서재원/정유나",  players: ["서재원", "정유나"] },
      { id: "B8", name: "한동훈/윤하나",  players: ["한동훈", "윤하나"] },
    ],
    "C등급 (복식)": [
      { id: "C1", name: "남궁민/이소연",  players: ["남궁민", "이소연"] },
      { id: "C2", name: "엄태구/박지현",  players: ["엄태구", "박지현"] },
      { id: "C3", name: "송강/김혜수",    players: ["송강", "김혜수"] },
      { id: "C4", name: "변요한/오연서",  players: ["변요한", "오연서"] },
      { id: "C5", name: "김수현/이민정",  players: ["김수현", "이민정"] },
      { id: "C6", name: "박보검/공효진",  players: ["박보검", "공효진"] },
      { id: "C7", name: "지창욱/신민아",  players: ["지창욱", "신민아"] },
      { id: "C8", name: "류준열/박소담",  players: ["류준열", "박소담"] },
    ],
    "D등급 (복식)": [
      { id: "D1", name: "장기용/이성경",  players: ["장기용", "이성경"] },
      { id: "D2", name: "이동욱/여진구",  players: ["이동욱", "여진구"] },
      { id: "D3", name: "박서준/김지원",  players: ["박서준", "김지원"] },
      { id: "D4", name: "유승호/강한나",  players: ["유승호", "강한나"] },
      { id: "D5", name: "고경표/이유비",  players: ["고경표", "이유비"] },
      { id: "D6", name: "온주완/이주우",  players: ["온주완", "이주우"] },
      { id: "D7", name: "도경수/조정석",  players: ["도경수", "조정석"] },
      { id: "D8", name: "최우식/공명",    players: ["최우식", "공명"] },
    ],
    "초심 (복식)": [
      { id: "E1", name: "이정재/강동원",  players: ["이정재", "강동원"] },
      { id: "E2", name: "박해준/허성태",  players: ["박해준", "허성태"] },
      { id: "E3", name: "위하준/류경수",  players: ["위하준", "류경수"] },
      { id: "E4", name: "장승조/유아인",  players: ["장승조", "유아인"] },
      { id: "E5", name: "이성민/김윤석",  players: ["이성민", "김윤석"] },
      { id: "E6", name: "김강우/오정세",  players: ["김강우", "오정세"] },
      { id: "E7", name: "임시완/박정민",  players: ["임시완", "박정민"] },
      { id: "E8", name: "채수빈/이주영",  players: ["채수빈", "이주영"] },
    ],
  };

  const createBracketWithTeams = (teams: { id: string; name: string; players: string[] }[]) => {
    const count = teams.length;
    const totalRounds = Math.log2(count);
    const matches: Match[] = [];

    for (let i = 1; i <= count / 2; i++) {
      matches.push({
        id: `R1-M${i}`,
        teamA: teams[i * 2 - 2],
        teamB: teams[i * 2 - 1],
        scoreA: null, scoreB: null, winnerId: null,
        status: "pending", round: 1,
        nextMatchId: `R2-M${Math.ceil(i / 2)}`,
        slot: i % 2 !== 0 ? 'top' : 'bottom',
      });
    }

    let currentRound = 2;
    let matchesInRound = count / 4;
    while (matchesInRound >= 1) {
      for (let i = 1; i <= matchesInRound; i++) {
        matches.push({
          id: `R${currentRound}-M${i}`,
          teamA: null, teamB: null, scoreA: null, scoreB: null, winnerId: null,
          status: "pending", round: currentRound,
          nextMatchId: matchesInRound === 1 ? null : `R${currentRound + 1}-M${Math.ceil(i / 2)}`,
          slot: i % 2 !== 0 ? 'top' : 'bottom',
        });
      }
      matchesInRound /= 2;
      currentRound++;
    }

    matches.push({
      id: "3RD-PLACE", teamA: null, teamB: null, scoreA: null, scoreB: null, winnerId: null,
      status: "pending", round: totalRounds, nextMatchId: null, slot: 'bottom', is3rdPlace: true,
    });

    return matches;
  };

  // State to manage brackets for all grades
  const [bracketData, setBracketData] = useState<Record<string, { matches: Match[], teamCount: number }>>({
    "A등급 (복식)": { matches: createBracketWithTeams(gradeTeams["A등급 (복식)"]), teamCount: 8 },
    "B등급 (복식)": { matches: createBracketWithTeams(gradeTeams["B등급 (복식)"]), teamCount: 8 },
    "C등급 (복식)": { matches: createBracketWithTeams(gradeTeams["C등급 (복식)"]), teamCount: 8 },
    "D등급 (복식)": { matches: createBracketWithTeams(gradeTeams["D등급 (복식)"]), teamCount: 8 },
    "초심 (복식)": { matches: createBracketWithTeams(gradeTeams["초심 (복식)"]), teamCount: 8 },
  });

  const [liveCourtAssignments, setLiveCourtAssignments] = useState([
    { id: 1, courtName: "1번 코트", grade: "A등급 (복식)", matchId: "R1-M1", startTime: "11:00" },
    { id: 2, courtName: "2번 코트", grade: "B등급 (복식)", matchId: "R1-M1", startTime: "11:00" },
    { id: 3, courtName: "3번 코트", grade: "C등급 (복식)", matchId: "R1-M1", startTime: "11:00" },
    { id: 4, courtName: "4번 코트", grade: "D등급 (복식)", matchId: "R1-M1", startTime: "11:00" },
  ]);

  const handleMatchResult = (grade: string, matchId: string, scoreA: number, scoreB: number, winnerId: string) => {
    setBracketData(prev => {
        const gradeInfo = prev[grade];
        if (!gradeInfo) return prev;

        let newMatches = gradeInfo.matches.map(m => 
            m.id === matchId ? { ...m, scoreA, scoreB, winnerId, status: "completed" as const } : m
        );
        const match = newMatches.find(m => m.id === matchId);
        
        // Propagate winner
        if (match?.nextMatchId) {
            const nextMatchIdx = newMatches.findIndex(m => m.id === match.nextMatchId);
            if (nextMatchIdx !== -1) {
                const winnerTeam = winnerId === match.teamA?.id ? match.teamA : match.teamB;
                if (match.slot === 'top') newMatches[nextMatchIdx].teamA = winnerTeam;
                else newMatches[nextMatchIdx].teamB = winnerTeam;
            }
        }
        
        // 3rd place logic
        const totalRounds = Math.log2(gradeInfo.teamCount);
        if (match?.round === totalRounds - 1 && !match.is3rdPlace) {
            const place3rdIdx = newMatches.findIndex(m => m.is3rdPlace);
            if (place3rdIdx !== -1) {
                const loserTeam = winnerId === match.teamA?.id ? match.teamB : match.teamA;
                if (match.id.endsWith('M1')) {
                    newMatches[place3rdIdx] = { ...newMatches[place3rdIdx], teamA: loserTeam };
                } else {
                    newMatches[place3rdIdx] = { ...newMatches[place3rdIdx], teamB: loserTeam };
                }
            }
        }

        return { ...prev, [grade]: { ...gradeInfo, matches: newMatches } };
    });
    setLiveCourtAssignments(prev => prev.map(a =>
      a.grade === grade && a.matchId === matchId ? { ...a, matchId: "", grade: "" } : a
    ));
  };

  // 카카오 알림 전송 stub — 추후 카카오 API 연동
  const sendKakaoNotification = (courtName: string, grade: string, matchId: string, startTime: string) => {
    const match = bracketData[grade]?.matches.find(m => m.id === matchId);
    if (!match) return;
    const [h, min] = startTime.split(":");
    const now = new Date();
    const start = new Date();
    start.setHours(parseInt(h), parseInt(min), 0);
    const diffMin = Math.round((start.getTime() - now.getTime()) / 60000);
    const remainText = diffMin <= 0
      ? "곧 시작"
      : diffMin < 60
        ? `${diffMin}분 후`
        : `${Math.floor(diffMin / 60)}시 ${diffMin % 60 > 0 ? `${diffMin % 60}분 ` : ""}후`;

    const message = [
      `[배드민턴 대회 경기 안내]`,
      `코트: ${courtName}`,
      `급수: ${grade}`,
      `경기: ${match.teamA!.name} vs ${match.teamB!.name}`,
      `시작 시간: ${startTime}`,
      `남은 시간: ${remainText}`,
    ].join("\n");

    // TODO: 카카오 API 연동 후 실제 전송
    console.log("[카카오 전송 예정]", message);
  };

  const handleAddCourtAssignment = () => {
    if (!courtForm.courtName || !courtForm.grade || !courtForm.matchId) return;
    if (editingCourtId !== null) {
      // 기존 빈 슬롯 업데이트
      setLiveCourtAssignments(prev => prev.map(a =>
        a.id === editingCourtId
          ? { ...a, courtName: courtForm.courtName, grade: courtForm.grade, matchId: courtForm.matchId, startTime: courtForm.startTime }
          : a
      ));
    } else {
      // 새 코트 추가
      setLiveCourtAssignments(prev => [
        ...prev,
        {
          id: prev.length > 0 ? Math.max(...prev.map(a => a.id)) + 1 : 1,
          courtName: courtForm.courtName,
          grade: courtForm.grade,
          matchId: courtForm.matchId,
          startTime: courtForm.startTime,
        }
      ]);
    }
    if (sendKakao) sendKakaoNotification(courtForm.courtName, courtForm.grade, courtForm.matchId, courtForm.startTime);
    setIsCourtDialogOpen(false);
    setEditingCourtId(null);
    setSendKakao(false);
    setCourtForm({ courtName: "", grade: "", matchId: "", startTime: "" });
  };

  const getRoundLabel = (round: number, teamCount: number) => {
    const totalRounds = Math.log2(teamCount);
    if (round === totalRounds) return "결승";
    const teamsInRound = Math.pow(2, totalRounds - round + 1);
    return `${teamsInRound}강전`;
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "from-indigo-600 to-purple-500";
    if (grade.startsWith("B")) return "from-emerald-400 to-cyan-500";
    if (grade.startsWith("C")) return "from-amber-400 to-yellow-600";
    if (grade.startsWith("D")) return "from-slate-300 to-slate-500";
    return "from-orange-700 to-amber-900";
  };

  const visibleMatches = isExpanded
    ? liveCourtAssignments
    : liveCourtAssignments.slice(0, 10);

  const tournamentName = "제15회 마곡나루 셔틀콕 배드민턴 대회";
  
  const gradeColors: Record<string, string> = {
    "A등급 (복식)": "from-indigo-600 to-purple-500",
    "B등급 (복식)": "from-emerald-400 to-cyan-500",
    "C등급 (복식)": "from-amber-400 to-yellow-600",
    "D등급 (복식)": "from-slate-300 to-slate-500",
    "초심 (복식)":  "from-orange-700 to-amber-900",
  };

  const gradeProgress = Object.entries(bracketData).map(([name, data]) => ({
    name,
    current: data.matches.filter(m => m.status === "completed").length,
    total:   data.matches.filter(m => !m.is3rdPlace).length,
    color:   gradeColors[name] ?? "from-slate-300 to-slate-500",
  }));

  const participants = [
    // A등급
    { id:  1, name: "박철수",  grade: "A등급 (복식)", teamName: "박철수/김영희",  bestRank: "-" },
    { id:  2, name: "김영희",  grade: "A등급 (복식)", teamName: "박철수/김영희",  bestRank: "-" },
    { id:  3, name: "이민준",  grade: "A등급 (복식)", teamName: "이민준/한지민",  bestRank: "-" },
    { id:  4, name: "한지민",  grade: "A등급 (복식)", teamName: "이민준/한지민",  bestRank: "-" },
    { id:  5, name: "최승우",  grade: "A등급 (복식)", teamName: "최승우/강하은",  bestRank: "-" },
    { id:  6, name: "강하은",  grade: "A등급 (복식)", teamName: "최승우/강하은",  bestRank: "-" },
    { id:  7, name: "정대훈",  grade: "A등급 (복식)", teamName: "정대훈/오수연",  bestRank: "-" },
    { id:  8, name: "오수연",  grade: "A등급 (복식)", teamName: "정대훈/오수연",  bestRank: "-" },
    { id:  9, name: "김태양",  grade: "A등급 (복식)", teamName: "김태양/박민지",  bestRank: "-" },
    { id: 10, name: "박민지",  grade: "A등급 (복식)", teamName: "김태양/박민지",  bestRank: "-" },
    { id: 11, name: "류승민",  grade: "A등급 (복식)", teamName: "류승민/이수아",  bestRank: "-" },
    { id: 12, name: "이수아",  grade: "A등급 (복식)", teamName: "류승민/이수아",  bestRank: "-" },
    { id: 13, name: "강동원",  grade: "A등급 (복식)", teamName: "강동원/최예진",  bestRank: "-" },
    { id: 14, name: "최예진",  grade: "A등급 (복식)", teamName: "강동원/최예진",  bestRank: "-" },
    { id: 15, name: "윤성호",  grade: "A등급 (복식)", teamName: "윤성호/임나연",  bestRank: "-" },
    { id: 16, name: "임나연",  grade: "A등급 (복식)", teamName: "윤성호/임나연",  bestRank: "-" },
    // B등급
    { id: 17, name: "신동혁",  grade: "B등급 (복식)", teamName: "신동혁/김보라",  bestRank: "-" },
    { id: 18, name: "김보라",  grade: "B등급 (복식)", teamName: "신동혁/김보라",  bestRank: "-" },
    { id: 19, name: "이준호",  grade: "B등급 (복식)", teamName: "이준호/박채원",  bestRank: "-" },
    { id: 20, name: "박채원",  grade: "B등급 (복식)", teamName: "이준호/박채원",  bestRank: "-" },
    { id: 21, name: "황민수",  grade: "B등급 (복식)", teamName: "황민수/최지우",  bestRank: "-" },
    { id: 22, name: "최지우",  grade: "B등급 (복식)", teamName: "황민수/최지우",  bestRank: "-" },
    { id: 23, name: "조성현",  grade: "B등급 (복식)", teamName: "조성현/안유진",  bestRank: "-" },
    { id: 24, name: "안유진",  grade: "B등급 (복식)", teamName: "조성현/안유진",  bestRank: "-" },
    { id: 25, name: "배진호",  grade: "B등급 (복식)", teamName: "배진호/김소희",  bestRank: "-" },
    { id: 26, name: "김소희",  grade: "B등급 (복식)", teamName: "배진호/김소희",  bestRank: "-" },
    { id: 27, name: "문성훈",  grade: "B등급 (복식)", teamName: "문성훈/이다인",  bestRank: "-" },
    { id: 28, name: "이다인",  grade: "B등급 (복식)", teamName: "문성훈/이다인",  bestRank: "-" },
    { id: 29, name: "서재원",  grade: "B등급 (복식)", teamName: "서재원/정유나",  bestRank: "-" },
    { id: 30, name: "정유나",  grade: "B등급 (복식)", teamName: "서재원/정유나",  bestRank: "-" },
    { id: 31, name: "한동훈",  grade: "B등급 (복식)", teamName: "한동훈/윤하나",  bestRank: "-" },
    { id: 32, name: "윤하나",  grade: "B등급 (복식)", teamName: "한동훈/윤하나",  bestRank: "-" },
    // C등급
    { id: 33, name: "남궁민",  grade: "C등급 (복식)", teamName: "남궁민/이소연",  bestRank: "-" },
    { id: 34, name: "이소연",  grade: "C등급 (복식)", teamName: "남궁민/이소연",  bestRank: "-" },
    { id: 35, name: "엄태구",  grade: "C등급 (복식)", teamName: "엄태구/박지현",  bestRank: "-" },
    { id: 36, name: "박지현",  grade: "C등급 (복식)", teamName: "엄태구/박지현",  bestRank: "-" },
    { id: 37, name: "송강",    grade: "C등급 (복식)", teamName: "송강/김혜수",    bestRank: "-" },
    { id: 38, name: "김혜수",  grade: "C등급 (복식)", teamName: "송강/김혜수",    bestRank: "-" },
    { id: 39, name: "변요한",  grade: "C등급 (복식)", teamName: "변요한/오연서",  bestRank: "-" },
    { id: 40, name: "오연서",  grade: "C등급 (복식)", teamName: "변요한/오연서",  bestRank: "-" },
    { id: 41, name: "김수현",  grade: "C등급 (복식)", teamName: "김수현/이민정",  bestRank: "-" },
    { id: 42, name: "이민정",  grade: "C등급 (복식)", teamName: "김수현/이민정",  bestRank: "-" },
    { id: 43, name: "박보검",  grade: "C등급 (복식)", teamName: "박보검/공효진",  bestRank: "-" },
    { id: 44, name: "공효진",  grade: "C등급 (복식)", teamName: "박보검/공효진",  bestRank: "-" },
    { id: 45, name: "지창욱",  grade: "C등급 (복식)", teamName: "지창욱/신민아",  bestRank: "-" },
    { id: 46, name: "신민아",  grade: "C등급 (복식)", teamName: "지창욱/신민아",  bestRank: "-" },
    { id: 47, name: "류준열",  grade: "C등급 (복식)", teamName: "류준열/박소담",  bestRank: "-" },
    { id: 48, name: "박소담",  grade: "C등급 (복식)", teamName: "류준열/박소담",  bestRank: "-" },
    // D등급
    { id: 49, name: "장기용",  grade: "D등급 (복식)", teamName: "장기용/이성경",  bestRank: "-" },
    { id: 50, name: "이성경",  grade: "D등급 (복식)", teamName: "장기용/이성경",  bestRank: "-" },
    { id: 51, name: "이동욱",  grade: "D등급 (복식)", teamName: "이동욱/여진구",  bestRank: "-" },
    { id: 52, name: "여진구",  grade: "D등급 (복식)", teamName: "이동욱/여진구",  bestRank: "-" },
    { id: 53, name: "박서준",  grade: "D등급 (복식)", teamName: "박서준/김지원",  bestRank: "-" },
    { id: 54, name: "김지원",  grade: "D등급 (복식)", teamName: "박서준/김지원",  bestRank: "-" },
    { id: 55, name: "유승호",  grade: "D등급 (복식)", teamName: "유승호/강한나",  bestRank: "-" },
    { id: 56, name: "강한나",  grade: "D등급 (복식)", teamName: "유승호/강한나",  bestRank: "-" },
    { id: 57, name: "고경표",  grade: "D등급 (복식)", teamName: "고경표/이유비",  bestRank: "-" },
    { id: 58, name: "이유비",  grade: "D등급 (복식)", teamName: "고경표/이유비",  bestRank: "-" },
    { id: 59, name: "온주완",  grade: "D등급 (복식)", teamName: "온주완/이주우",  bestRank: "-" },
    { id: 60, name: "이주우",  grade: "D등급 (복식)", teamName: "온주완/이주우",  bestRank: "-" },
    { id: 61, name: "도경수",  grade: "D등급 (복식)", teamName: "도경수/조정석",  bestRank: "-" },
    { id: 62, name: "조정석",  grade: "D등급 (복식)", teamName: "도경수/조정석",  bestRank: "-" },
    { id: 63, name: "최우식",  grade: "D등급 (복식)", teamName: "최우식/공명",    bestRank: "-" },
    { id: 64, name: "공명",    grade: "D등급 (복식)", teamName: "최우식/공명",    bestRank: "-" },
    // 초심
    { id: 65, name: "이정재",  grade: "초심 (복식)",  teamName: "이정재/강동원",  bestRank: "-" },
    { id: 66, name: "강동원",  grade: "초심 (복식)",  teamName: "이정재/강동원",  bestRank: "-" },
    { id: 67, name: "박해준",  grade: "초심 (복식)",  teamName: "박해준/허성태",  bestRank: "-" },
    { id: 68, name: "허성태",  grade: "초심 (복식)",  teamName: "박해준/허성태",  bestRank: "-" },
    { id: 69, name: "위하준",  grade: "초심 (복식)",  teamName: "위하준/류경수",  bestRank: "-" },
    { id: 70, name: "류경수",  grade: "초심 (복식)",  teamName: "위하준/류경수",  bestRank: "-" },
    { id: 71, name: "장승조",  grade: "초심 (복식)",  teamName: "장승조/유아인",  bestRank: "-" },
    { id: 72, name: "유아인",  grade: "초심 (복식)",  teamName: "장승조/유아인",  bestRank: "-" },
    { id: 73, name: "이성민",  grade: "초심 (복식)",  teamName: "이성민/김윤석",  bestRank: "-" },
    { id: 74, name: "김윤석",  grade: "초심 (복식)",  teamName: "이성민/김윤석",  bestRank: "-" },
    { id: 75, name: "김강우",  grade: "초심 (복식)",  teamName: "김강우/오정세",  bestRank: "-" },
    { id: 76, name: "오정세",  grade: "초심 (복식)",  teamName: "김강우/오정세",  bestRank: "-" },
    { id: 77, name: "임시완",  grade: "초심 (복식)",  teamName: "임시완/박정민",  bestRank: "-" },
    { id: 78, name: "박정민",  grade: "초심 (복식)",  teamName: "임시완/박정민",  bestRank: "-" },
    { id: 79, name: "채수빈",  grade: "초심 (복식)",  teamName: "채수빈/이주영",  bestRank: "-" },
    { id: 80, name: "이주영",  grade: "초심 (복식)",  teamName: "채수빈/이주영",  bestRank: "-" },
  ];

  // 참가자 전적 및 대회 진행 상태를 bracketData에서 동적 계산 (teamName 기준)
  const getParticipantStats = (grade: string, teamName: string) => {
    const teamId = gradeTeams[grade]?.find(t => t.name === teamName)?.id ?? null;
    if (!teamId) return { wins: 0, losses: 0, tournamentStatus: "대기중" };

    const matches = bracketData[grade]?.matches ?? [];
    const teamCount = bracketData[grade]?.teamCount ?? 8;

    const wins = matches.filter(m => m.status === "completed" && m.winnerId === teamId).length;
    const losses = matches.filter(m =>
      m.status === "completed" &&
      (m.teamA?.id === teamId || m.teamB?.id === teamId) &&
      m.winnerId !== teamId
    ).length;

    if (losses > 0) return { wins, losses, tournamentStatus: "탈락" };

    // 현재 코트에서 경기 중인지 확인
    const inCourt = liveCourtAssignments.some(a => {
      if (!a.matchId || a.grade !== grade) return false;
      const m = bracketData[a.grade]?.matches.find(mx => mx.id === a.matchId);
      return m && (m.teamA?.id === teamId || m.teamB?.id === teamId);
    });
    if (inCourt) return { wins, losses, tournamentStatus: "경기중" };

    // 다음 대기 경기 라운드 계산
    const nextMatch = matches.find(m =>
      m.status === "pending" &&
      (m.teamA?.id === teamId || m.teamB?.id === teamId)
    );
    if (nextMatch) {
      const label = getRoundLabel(nextMatch.round, teamCount);
      return { wins, losses, tournamentStatus: `${label} 대기` };
    }

    // 결승 우승자
    const wonFinal = matches.find(m =>
      !m.is3rdPlace && m.status === "completed" && m.winnerId === teamId && !m.nextMatchId
    );
    if (wonFinal) return { wins, losses, tournamentStatus: "우승" };

    return { wins, losses, tournamentStatus: "대기중" };
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 bg-[#F8FAFC] min-h-screen text-slate-900">
      {/* 관리자 프로필 & 대회명 & 핵심 지표 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 rounded-xl border-2 border-white bg-white shadow-sm overflow-hidden relative">
        <div className="flex items-center gap-6">
            <div className="relative">
                <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-white overflow-hidden flex items-center justify-center">
                    <UserCircle className="w-16 h-16 text-slate-300" />
                </div>
                <div className={`absolute -bottom-1 -right-1 bg-yellow-400 text-yellow-900 text-[12px] md:text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm border uppercase`}>
                    관리자
                </div>
            </div>
            <div className="space-y-1">
                <div className="flex items-center gap-2">
                    <h1 className="text-xl font-black tracking-tighter uppercase whitespace-nowrap">{tournamentName}</h1>
                    <Badge className="bg-emerald-500 text-white text-[12px] md:text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse inline-block" />
                      진행중
                    </Badge>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        <span className="text-[12px] md:text-[10px] font-black">마곡 실내 체육관</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-[12px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">참가팀</span>
                            <span className="text-xs md:text-[12px] font-black text-slate-900 leading-none">124</span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-[12px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">진행 경기</span>
                            <span className="text-xs md:text-[12px] font-black text-slate-900 leading-none">156 / 320</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
            {/* PIN 번호 (PIN 대회일 경우) */}
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 border-2 border-blue-100">
                <Lock className="h-3.5 w-3.5 text-blue-400" />
                <div>
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest leading-none mb-0.5">PIN 번호</p>
                    <p className="text-sm font-black text-blue-700 tracking-[0.2em]">482910</p>
                </div>
            </div>
            <Button variant="outline" className="h-11 px-4 rounded-xl border-2 border-slate-100 font-black text-[11px] hover:bg-slate-50 transition-all active:scale-95 flex items-center gap-2">
                <Share2 className="h-3.5 w-3.5 text-blue-500" />
                대회 링크 공유
            </Button>
        </div>
      </div>

      {/* 급수별 진행 상황 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
            <h2 className="text-lg font-black tracking-tighter uppercase flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-500" />
                급수별 실시간 진행 현황
            </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {gradeProgress.map((grade, idx) => {
                    const percent = Math.round((grade.current / grade.total) * 100) || 0;
                    return (
                        <Card key={idx} className="border-2 border-white bg-white shadow-sm rounded-xl p-4 flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[13px] md:text-[11px] font-black text-slate-800 truncate">{grade.name}</span>
                                <Button
                                    variant="secondary"
                                    className="h-6 px-1.5 rounded-md text-[12px] md:text-[10px] font-black text-blue-600 bg-blue-50/50 hover:bg-blue-100 border-none transition-all flex items-center shrink-0"
                                    onClick={() => {
                                        setSelectedGrade(grade.name);
                                        setIsBracketOpen(true);
                                    }}
                                >
                                    대진표 보기
                                </Button>
                            </div>

                            <div className="space-y-2">
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-50 relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${percent}%` }}
                                        transition={{ duration: 1, delay: idx * 0.1 }}
                                        className={`h-full bg-gradient-to-r ${grade.color}`}
                                    />
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[12px] md:text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                                        <span className="text-slate-900 font-bold">{grade.current}</span> / {grade.total} 경기
                                    </span>
                                    <span className="text-[13px] md:text-[11px] font-black text-blue-600">{percent}%</span>
                                </div>
                            </div>
                        </Card>
                    );
                })}
        </div>
      </div>

      {/* 진행 경기 보드 (Full width grid) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
            <h2 className="text-lg font-black tracking-tighter uppercase flex items-center gap-2">
                진행 경기 보드
            </h2>
            <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-slate-200 text-slate-400 text-[12px] md:text-[10px] font-black uppercase">총 {liveCourtAssignments.filter(a => a.matchId).length}개 코트 운영 중</Badge>
            </div>
        </div>
        
        {/* Grid container for matches - Fixed 5-column layout on XL, no stretching */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <AnimatePresence>
                {visibleMatches.map((assignment) => {
                    const isEmpty = !assignment.matchId;
                    const match = isEmpty ? null : bracketData[assignment.grade]?.matches.find(m => m.id === assignment.matchId);

                    // 빈 슬롯 — 경기 종료 후 코트가 비어 있는 상태
                    if (isEmpty) {
                        return (
                            <div key={assignment.id} className="w-full flex">
                                <Card
                                    onClick={() => openCourtDialog(assignment.id, assignment.courtName)}
                                    className="border-2 border-dashed border-slate-200 bg-transparent shadow-none rounded-xl flex flex-col items-center justify-center p-4 w-full min-h-[100px] gap-2 cursor-pointer group hover:border-blue-300 transition-all"
                                >
                                    <span className="bg-slate-200 text-slate-500 text-[12px] md:text-[10px] font-black px-2.5 py-0.5 rounded shadow-sm group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">{assignment.courtName}</span>
                                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest group-hover:text-blue-400 transition-colors">경기 지정하기</p>
                                </Card>
                            </div>
                        );
                    }

                    if (!match) return null;

                    return (
                        <motion.div
                            key={assignment.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="w-full flex"
                        >
                            <Popover>
                                <PopoverTrigger className="w-full text-left outline-none">
                                    <Card className="border-2 border-white bg-white shadow-sm rounded-xl overflow-hidden w-full h-full flex flex-col py-0 gap-0 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-blue-100/50 cursor-pointer group/match">
                                        <div className="bg-slate-50 border-b border-slate-100 px-4 py-2.5 flex items-center justify-between shrink-0 transition-colors group-hover/match:bg-blue-50/30">
                                            <div className="flex items-center gap-2.5">
                                                <span className="bg-slate-900 text-white text-[12px] md:text-[10px] font-black px-2.5 py-0.5 rounded shadow-sm">
                                                    {assignment.courtName}
                                                </span>
                                                <span className={cn(
                                                    "text-[12px] md:text-[10px] font-black text-white px-2.5 py-0.5 rounded-full bg-gradient-to-br shadow-sm", 
                                                    getGradeColor(assignment.grade)
                                                )}>
                                                    {assignment.grade.split(' ')[0]}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-[12px] md:text-[10px] font-black text-slate-500">
                                                <Clock className="h-4 w-4 text-slate-400 group-hover/match:text-blue-500 transition-colors" />
                                                <span>{assignment.startTime}</span>
                                            </div>
                                        </div>
                                        
                                        <div className="p-4 flex-1 flex flex-col justify-center">
                                            <div className="flex items-center justify-between gap-4">
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[14px] md:text-[13px] font-black text-slate-900 truncate leading-none group-hover/match:text-blue-600 transition-colors">{match.teamA?.name || '???'}</p>
                                                    <p className="text-[12px] text-zinc-400 font-bold truncate tracking-tight mt-1.5">{match.teamA?.players.join(', ') || '엔트리 대기'}</p>
                                                </div>
                                                <div className="text-[12px] md:text-[10px] font-black text-slate-400 bg-slate-50 border border-slate-100 w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover/match:border-blue-200 group-hover/match:text-blue-400 transition-all">VS</div>
                                                <div className="flex-1 min-w-0 text-right">
                                                    <p className="text-[14px] md:text-[13px] font-black text-slate-900 truncate leading-none group-hover/match:text-blue-600 transition-colors">{match.teamB?.name || '???'}</p>
                                                    <p className="text-[12px] text-zinc-400 font-bold truncate tracking-tight text-right mt-1.5">{match.teamB?.players.join(', ') || '엔트리 대기'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </PopoverTrigger>
                                <PopoverContent className="w-80 p-6 rounded-2xl shadow-2xl border-2 border-slate-100" side="bottom" align="center">
                                    <div className="space-y-6">
                                        <div className="text-center space-y-1">
                                            <h4 className="font-black text-slate-900 uppercase tracking-tighter">경기 결과 입력</h4>
                                            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{assignment.courtName} - {assignment.grade}</p>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-8 relative">
                                            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300">VS</div>
                                            <div className="space-y-3">
                                                <p className="text-[11px] font-black text-slate-900 truncate text-center">{match.teamA?.name}</p>
                                                <Input 
                                                    id={`score-a-${assignment.id}`}
                                                    type="number" 
                                                    placeholder="0" 
                                                    className="h-14 text-center text-2xl font-black rounded-xl border-2 border-slate-50 focus:border-blue-500 transition-all"
                                                />
                                            </div>
                                            <div className="space-y-3">
                                                <p className="text-[11px] font-black text-slate-900 truncate text-center">{match.teamB?.name}</p>
                                                <Input 
                                                    id={`score-b-${assignment.id}`}
                                                    type="number" 
                                                    placeholder="0" 
                                                    className="h-14 text-center text-2xl font-black rounded-xl border-2 border-slate-50 focus:border-blue-500 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <Button 
                                            className="w-full h-12 bg-slate-900 hover:bg-blue-600 text-white font-black rounded-xl transition-all active:scale-95 text-xs group/btn"
                                            onClick={() => {
                                                const scoreA = parseInt((document.getElementById(`score-a-${assignment.id}`) as HTMLInputElement).value) || 0;
                                                const scoreB = parseInt((document.getElementById(`score-b-${assignment.id}`) as HTMLInputElement).value) || 0;
                                                const winnerId = scoreA > scoreB ? match.teamA!.id : match.teamB!.id;
                                                handleMatchResult(assignment.grade, assignment.matchId, scoreA, scoreB, winnerId);
                                            }}
                                        >
                                            경기 종료 및 대진표 반영
                                            <Trophy className="ml-2 h-3.5 w-3.5 group-hover/btn:animate-bounce" />
                                        </Button>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
            
            <Card
                onClick={() => openCourtDialog(null)}
                className="border-2 border-dashed border-slate-200 bg-transparent shadow-none rounded-xl flex items-center justify-center p-4 group hover:border-blue-300 transition-all cursor-pointer min-h-[100px] h-full"
            >
                <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-blue-500">
                    <Plus className="h-5 w-5" />
                    <p className="text-[9px] font-black uppercase tracking-widest text-center">코트 지정</p>
                </div>
            </Card>
        </div>

        {liveCourtAssignments.length > 10 && (
            <div className="flex justify-center mt-2">
                <Button 
                    variant="ghost" 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-[12px] md:text-[10px] font-black text-slate-400 hover:text-blue-600 hover:bg-white flex items-center gap-1 px-4 py-1 h-auto"
                >
                    {isExpanded ? (
                        <>접기 <ChevronUp className="h-3 w-3" /></>
                    ) : (
                        <>더보기 <ChevronDown className="h-3 w-3" /></>
                    )}
                </Button>
            </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        <div className="lg:col-span-2">
          <div className="flex flex-col gap-3">
            {/* 헤더 */}
            <div className="flex flex-row items-center justify-between px-2">
              <h2 className="text-lg font-black tracking-tighter uppercase flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-500" />
                참가 선수 현황
                <span className="text-sm font-black text-slate-300">{participants.length}</span>
              </h2>
            </div>

            {/* 급수 필터 + 검색 한 줄 */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 flex-wrap flex-1 min-w-0">
                {["전체", ...Object.keys(bracketData)].map((g) => {
                  const isActive = participantGradeFilter === g;
                  const shortName = g === "전체" ? "전체" : g.split(" ")[0];
                  return (
                    <button
                      key={g}
                      onClick={() => setParticipantGradeFilter(g)}
                      className={cn(
                        "px-3 py-1 rounded-full text-[11px] font-black transition-all border whitespace-nowrap",
                        isActive && g !== "전체"
                          ? `bg-gradient-to-br ${getGradeColor(g)} text-white border-transparent shadow-sm`
                          : isActive
                          ? "bg-slate-900 text-white border-transparent shadow-sm"
                          : "bg-white text-slate-500 border-slate-100 hover:border-slate-300"
                      )}
                    >
                      {shortName}
                      <span className={cn("ml-1", isActive ? "text-white/70" : "text-slate-300")}>
                        {g === "전체" ? participants.length : participants.filter(p => p.grade === g).length}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="relative shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                <Input
                  placeholder="선수명 검색"
                  value={participantSearch}
                  onChange={(e) => setParticipantSearch(e.target.value)}
                  className="pl-8 h-8 w-[200px] rounded-xl border-2 border-white bg-white shadow-sm font-bold text-[12px] focus:border-blue-400 transition-all"
                />
              </div>
            </div>

            {/* 테이블 */}
            <div className="rounded-xl border-2 border-white bg-white shadow-sm overflow-hidden">
            <div className="overflow-y-auto" style={{ maxHeight: "400px" }}>
              {(() => {
                const filtered = participants.filter(p => {
                  const matchGrade = participantGradeFilter === "전체" || p.grade === participantGradeFilter;
                  const matchSearch = !participantSearch || p.name.includes(participantSearch);
                  return matchGrade && matchSearch;
                });
                return (
                  <Table>
                    <TableHeader className="bg-slate-50 border-b border-slate-100 sticky top-0 z-10">
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="text-[11px] font-black text-slate-400 uppercase py-3 pl-4">선수명</TableHead>
                        <TableHead className="text-[11px] font-black text-slate-400 uppercase py-3 px-4">급수</TableHead>
                        <TableHead className="text-[11px] font-black text-slate-400 uppercase py-3 px-4 text-center">총 전적</TableHead>
                        <TableHead className="text-[11px] font-black text-slate-400 uppercase py-3 px-4 text-center">최고 순위</TableHead>
                        <TableHead className="text-[11px] font-black text-slate-400 uppercase py-3 pr-4 text-right">대회 진행</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filtered.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-10 text-slate-300 font-black text-sm">
                            검색 결과가 없습니다
                          </TableCell>
                        </TableRow>
                      ) : filtered.map((p) => {
                        const stats = getParticipantStats(p.grade, p.teamName);
                        return (
                        <TableRow key={p.id} className="border-b border-slate-50 hover:bg-slate-50 transition-all">
                          <TableCell className="py-3.5 pl-4">
                            <div className="font-black text-sm">{p.name}</div>
                            <div className="text-[10px] text-slate-400 font-bold mt-0.5">파트너: {p.teamName.replace(p.name, "").replace("/", "").trim()}</div>
                          </TableCell>
                          <TableCell className="px-4">
                            <span className={cn(
                              "text-[11px] font-black text-white px-2.5 py-1 rounded-full bg-gradient-to-br shadow-sm",
                              getGradeColor(p.grade)
                            )}>
                              {p.grade.split(" ")[0]}
                            </span>
                          </TableCell>
                          <TableCell className="px-4 text-center">
                            <span className="text-[12px] font-black text-blue-600">{stats.wins}승</span>
                            <span className="text-[12px] font-black text-slate-300 mx-1">/</span>
                            <span className="text-[12px] font-black text-slate-400">{stats.losses}패</span>
                          </TableCell>
                          <TableCell className="px-4 text-center">
                            <span className="text-[12px] font-black text-slate-500">{p.bestRank}</span>
                          </TableCell>
                          <TableCell className="text-right pr-4">
                            <Badge className={cn(
                              "font-black px-2.5 py-1 rounded-lg text-[11px] border-none whitespace-nowrap",
                              stats.tournamentStatus === "경기중" ? "bg-blue-600 text-white" :
                              stats.tournamentStatus === "탈락"   ? "bg-slate-200 text-slate-500" :
                              stats.tournamentStatus === "우승"   ? "bg-yellow-400 text-yellow-900" :
                              stats.tournamentStatus.endsWith("대기") ? "bg-amber-400 text-white" :
                              "bg-slate-100 text-slate-500"
                            )}>
                              {stats.tournamentStatus}
                            </Badge>
                          </TableCell>
                        </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                );
              })()}
            </div>
            </div>
          </div>
        </div>

        {/* Sidebar — 운영 공지사항 */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-lg font-black tracking-tighter uppercase flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-blue-500" />
              운영 공지사항
              <span className="text-sm font-black text-slate-300">{notices.length}</span>
            </h2>
          </div>

          {/* 입력 폼 */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                placeholder="공지사항을 입력하세요"
                value={noticeInput}
                onChange={(e) => setNoticeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && noticeInput.trim()) {
                    setNotices(prev => [noticeInput.trim(), ...prev]);
                    setNoticeInput("");
                  }
                }}
                className="h-9 rounded-xl border-2 border-white bg-white shadow-sm font-bold text-sm focus:border-blue-400 transition-all pr-3"
              />
            </div>
            <Button
              onClick={() => {
                if (!noticeInput.trim()) return;
                setNotices(prev => [noticeInput.trim(), ...prev]);
                setNoticeInput("");
              }}
              className="h-9 px-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-black text-[12px] transition-all active:scale-95 shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* 공지 목록 */}
          <div className="overflow-y-auto space-y-2" style={{ maxHeight: "400px" }}>
            {notices.length === 0 ? (
              <div className="text-center py-8 text-slate-300 font-black text-sm">
                등록된 공지사항이 없습니다
              </div>
            ) : notices.map((notif, i) => {
              const isExpanded = expandedNotices.has(i);
              return (
                <div key={i} className="group flex items-start gap-2 p-3 rounded-xl bg-white border-2 border-white hover:border-slate-100 shadow-sm transition-all">
                  <span className="text-[12px] font-black text-blue-500 shrink-0 leading-snug w-5 text-center">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className={cn("text-[12px] font-bold text-slate-600 leading-snug flex-1 min-w-0", !isExpanded && "truncate")}>
                        {notif}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => setExpandedNotices(prev => {
                            const next = new Set(prev);
                            isExpanded ? next.delete(i) : next.add(i);
                            return next;
                          })}
                          className="text-slate-300 hover:text-blue-400 transition-colors"
                        >
                          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          onClick={() => setNotices(prev => prev.filter((_, idx) => idx !== i))}
                          className="text-slate-200 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 font-black text-[11px] leading-none"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    {isExpanded && (
                      <p className="text-[12px] font-bold text-slate-600 leading-relaxed mt-1">{notif}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 코트 지정 다이얼로그 */}
      <Dialog open={isCourtDialogOpen} onOpenChange={setIsCourtDialogOpen}>
        <DialogContent className="max-w-md rounded-2xl border-2 border-slate-100 p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-5 pb-3 border-b border-slate-100">
            <DialogTitle className="text-base font-black tracking-tighter uppercase flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              코트 지정
            </DialogTitle>
          </DialogHeader>

          <div className="px-6 pt-5 pb-5 space-y-5">
            {/* 코트 이름 */}
            <div>
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">코트 이름</label>
              <Input
                placeholder="예) 1번 코트"
                value={courtForm.courtName}
                onChange={(e) => setCourtForm(prev => ({ ...prev, courtName: e.target.value }))}
                className="h-11 rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-blue-500 transition-all"
              />
            </div>

            {/* 급수 선택 — 배지 방식 */}
            <div>
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">급수</label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(bracketData).map((grade) => {
                  const isSelected = courtForm.grade === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setCourtForm(prev => ({ ...prev, grade, matchId: "" }))}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-[12px] font-black transition-all active:scale-95",
                        isSelected
                          ? `bg-gradient-to-br ${getGradeColor(grade)} text-white shadow-md ring-0 border-0`
                          : "bg-white text-slate-500 border-2 border-slate-100 hover:border-slate-300"
                      )}
                    >
                      {grade.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 경기 선택 */}
            <div>
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">경기</label>
              {courtForm.matchId ? (
                <div className="flex items-center gap-2 h-11 px-3 rounded-xl border-2 border-emerald-200 bg-emerald-50">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span className="font-black text-sm text-slate-900 truncate flex-1">
                    {(() => {
                      const m = bracketData[courtForm.grade]?.matches.find(m => m.id === courtForm.matchId);
                      const label = m ? getRoundLabel(m.round, bracketData[courtForm.grade]?.teamCount ?? 8) : "";
                      return m ? `[${label}] ${m.teamA!.name} vs ${m.teamB!.name}` : "";
                    })()}
                  </span>
                  <button
                    onClick={() => setCourtForm(prev => ({ ...prev, matchId: "" }))}
                    className="text-slate-400 hover:text-slate-600 text-xs font-black shrink-0"
                  >✕</button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  disabled={!courtForm.grade}
                  onClick={() => setIsBracketSelectOpen(true)}
                  className="w-full h-11 rounded-xl border-2 border-slate-100 font-black text-sm text-slate-500 hover:border-blue-300 hover:text-blue-600 disabled:opacity-40 justify-start px-3"
                >
                  {courtForm.grade ? "대진표에서 경기 선택 →" : "급수를 먼저 선택하세요"}
                </Button>
              )}
            </div>

            {/* 시작 시간 */}
            <div>
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">시작 시간</label>
              <div className="flex items-center gap-2">
                {/* 시 */}
                <Select
                  value={courtForm.startTime.split(":")[0] || ""}
                  onValueChange={(h) => {
                    const m = courtForm.startTime.split(":")[1] || "00";
                    setCourtForm(prev => ({ ...prev, startTime: `${h}:${m}` }));
                  }}
                >
                  <SelectTrigger className="flex-1 h-11 rounded-xl border-2 border-slate-100 font-black text-sm focus:border-blue-500">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <SelectValue placeholder="시" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="max-h-48">
                    {Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0")).map(h => (
                      <SelectItem key={h} value={h} className="font-black">{h}시</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <span className="text-lg font-black text-slate-300">:</span>

                {/* 분 */}
                <Select
                  value={courtForm.startTime.split(":")[1] || ""}
                  onValueChange={(m) => {
                    const h = courtForm.startTime.split(":")[0] || "00";
                    setCourtForm(prev => ({ ...prev, startTime: `${h}:${m}` }));
                  }}
                >
                  <SelectTrigger className="flex-1 h-11 rounded-xl border-2 border-slate-100 font-black text-sm focus:border-blue-500">
                    <SelectValue placeholder="분" />
                  </SelectTrigger>
                  <SelectContent className="max-h-48">
                    {["00","05","10","15","20","25","30","35","40","45","50","55"].map(m => (
                      <SelectItem key={m} value={m} className="font-black">{m}분</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {/* 카카오 알림 */}
            <div className={cn(
              "rounded-xl border-2 p-3 transition-all",
              sendKakao ? "border-yellow-300 bg-yellow-50" : "border-slate-100 bg-slate-50"
            )}>
              <label className="flex items-center gap-3 cursor-pointer">
                <Checkbox
                  checked={sendKakao}
                  onCheckedChange={(v) => setSendKakao(!!v)}
                  className="data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400"
                />
                <div className="flex items-center gap-2">
                  <MessageCircle className={cn("h-4 w-4", sendKakao ? "text-yellow-500" : "text-slate-400")} />
                  <span className={cn("text-[12px] font-black", sendKakao ? "text-yellow-700" : "text-slate-500")}>
                    카톡으로 게임 진행 알림 보내기
                  </span>
                </div>
              </label>

              {sendKakao && courtForm.matchId && courtForm.startTime && (
                <div className="mt-3 pt-3 border-t border-yellow-200">
                  <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest mb-2">전송 예정 메시지 미리보기</p>
                  <div className="bg-white rounded-lg p-3 border border-yellow-200 space-y-1">
                    {(() => {
                      const match = bracketData[courtForm.grade]?.matches.find(m => m.id === courtForm.matchId);
                      const teamCount = bracketData[courtForm.grade]?.teamCount ?? 8;
                      const roundLabel = match ? getRoundLabel(match.round, teamCount) : "";
                      return (
                        <>
                          <p className="text-[11px] font-black text-slate-700">[배드민턴 대회 경기 안내]</p>
                          <p className="text-[11px] text-slate-500">📍 코트: <span className="font-black text-slate-700">{courtForm.courtName}</span></p>
                          <p className="text-[11px] text-slate-500">🏸 급수: <span className="font-black text-slate-700">{courtForm.grade}</span></p>
                          <p className="text-[11px] text-slate-500">⚔️ 경기: <span className="font-black text-slate-700">[{roundLabel}] {match?.teamA?.name} vs {match?.teamB?.name}</span></p>
                          <p className="text-[11px] text-slate-500">🕐 시작: <span className="font-black text-slate-700">{courtForm.startTime} <span className="text-yellow-500">(남은 시간)</span></span></p>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="px-6 pb-6">
            <Button
              className="w-full h-12 bg-slate-900 hover:bg-blue-600 text-white font-black rounded-xl transition-all active:scale-95 text-xs"
              onClick={handleAddCourtAssignment}
              disabled={!courtForm.courtName || !courtForm.grade || !courtForm.matchId}
            >
              {sendKakao ? "코트 지정 완료 + 카톡 알림 전송" : "코트 지정 완료"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* 경기 선택용 브라켓 팝업 (선택 모드) */}
      {courtForm.grade && (
        <BracketView
          isOpen={isBracketSelectOpen}
          onOpenChange={setIsBracketSelectOpen}
          gradeName={courtForm.grade}
          matches={bracketData[courtForm.grade]?.matches || []}
          onMatchesChange={() => {}}
          teamCount={bracketData[courtForm.grade]?.teamCount || 8}
          selectionMode
          assignedMatchIds={liveCourtAssignments.filter(a => a.matchId).map(a => a.matchId)}
          onSelectMatch={(matchId) => setCourtForm(prev => ({ ...prev, matchId }))}
        />
      )}

        <BracketView
            isOpen={isBracketOpen} 
            onOpenChange={setIsBracketOpen} 
            gradeName={selectedGrade} 
            matches={bracketData[selectedGrade]?.matches || []}
            onMatchesChange={(newMatches) => {
                setBracketData(prev => ({
                    ...prev,
                    [selectedGrade]: { ...prev[selectedGrade], matches: newMatches }
                }));
            }}
            teamCount={bracketData[selectedGrade]?.teamCount || 8}
        />
    </div>
  );
}
