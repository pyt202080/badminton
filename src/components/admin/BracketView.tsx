"use client";

import { useState, useMemo } from "react";
import {
  Trophy,
  CheckCircle2,
  Medal,
  MousePointerClick,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface Team {
  id: string;
  name: string;
  players: string[];
}

export interface Match {
  id: string;
  teamA: Team | null;
  teamB: Team | null;
  scoreA: number | null;
  scoreB: number | null;
  winnerId: string | null;
  status: "pending" | "live" | "completed";
  round: number;
  nextMatchId: string | null;
  slot: 'top' | 'bottom';
  is3rdPlace?: boolean;
}

interface BracketViewProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  gradeName: string;
  matches: Match[];
  onMatchesChange: (newMatches: Match[]) => void;
  teamCount: number;
  // 경기 선택 모드
  selectionMode?: boolean;
  assignedMatchIds?: string[];
  onSelectMatch?: (matchId: string) => void;
}

export function BracketView({
    isOpen,
    onOpenChange,
    gradeName,
    matches,
    onMatchesChange,
    teamCount,
    selectionMode = false,
    assignedMatchIds = [],
    onSelectMatch,
}: BracketViewProps) {

  const handleSetScore = (matchId: string, scoreA: number, scoreB: number, winnerId: string) => {
    let newMatches = matches.map(m => m.id === matchId ? { ...m, scoreA, scoreB, winnerId, status: "completed" as const } : m);
    const match = newMatches.find(m => m.id === matchId);
    if (!match) return;

    const totalRounds = Math.log2(teamCount);
    const isSemiFinal = match.round === totalRounds - 1 && !match.is3rdPlace;

    if (match.nextMatchId) {
        const nextMatchIdx = newMatches.findIndex(m => m.id === match.nextMatchId);
        if (nextMatchIdx !== -1) {
            const nextMatch = { ...newMatches[nextMatchIdx] };
            const winnerTeam = match.winnerId === match.teamA?.id ? match.teamA : match.teamB;
            if (match.slot === 'top') nextMatch.teamA = winnerTeam;
            else nextMatch.teamB = winnerTeam;
            newMatches[nextMatchIdx] = nextMatch;
        }
    }

    if (isSemiFinal) {
        const place3rdMatchIdx = newMatches.findIndex(m => m.is3rdPlace);
        if (place3rdMatchIdx !== -1) {
            const place3rdMatch = { ...newMatches[place3rdMatchIdx] };
            const loserTeam = match.winnerId === match.teamA?.id ? match.teamB : match.teamA;
            if (match.id.endsWith('M1')) place3rdMatch.teamA = loserTeam;
            else place3rdMatch.teamB = loserTeam;
            newMatches[place3rdMatchIdx] = place3rdMatch;
        }
    }

    onMatchesChange(newMatches);
  };

  const rounds = useMemo(() => {
    const rSet = new Set(matches.map(m => m.round));
    return Array.from(rSet).sort((a, b) => a - b);
  }, [matches]);

  const getRoundLabel = (r: number) => {
    const totalRounds = Math.log2(teamCount);
    if (r === totalRounds) return "결승 및 3위전";
    const teamsInRound = Math.pow(2, totalRounds - r + 1);
    return `${teamsInRound}강전`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[98vw] lg:max-w-[1400px] w-full h-[95vh] p-0 border-none shadow-2xl bg-[#F8FAFC] overflow-hidden flex flex-col sm:max-w-none">
        <DialogHeader className="p-4 md:p-6 bg-white border-b border-slate-100 flex flex-row items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <Badge className={cn(
                      "text-white font-black text-[12px] md:text-[10px] px-2 py-0.5 rounded-full uppercase",
                      selectionMode ? "bg-emerald-500" : "bg-blue-600"
                    )}>
                      {selectionMode ? "경기 선택" : "대진표"}
                    </Badge>
                    <DialogTitle className="text-lg md:text-xl font-black tracking-tight">{gradeName}</DialogTitle>
                </div>
                <DialogDescription className="text-[12px] md:text-[10px] font-medium text-slate-400">
                    {selectionMode
                      ? "코트에 배정할 경기를 클릭하세요. 이미 진행 중이거나 완료된 경기는 선택할 수 없습니다."
                      : "전체 토너먼트 현황 (4강 패자는 3위 결정전으로 진출합니다)"}
                </DialogDescription>
            </div>
          </div>
          <div className="flex items-center gap-3">
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-auto bg-[#F8FAFC] custom-scrollbar scroll-smooth">
          <div className="p-4 md:p-8 flex flex-row items-stretch gap-4 md:gap-8 min-w-fit h-full">
            {rounds.map((rNum) => {
                const roundMatches = matches.filter(m => m.round === rNum);
                const isFinalRound = rNum === Math.log2(teamCount);

                return (
                    <div key={rNum} className="flex flex-col h-full min-w-[180px] md:min-w-[220px]">
                        <div className="text-center mb-4 md:mb-6 shrink-0">
                            <span className="px-4 py-1.5 rounded-full bg-white border-2 border-slate-100 text-[12px] md:text-[10px] font-black text-blue-600 uppercase tracking-widest shadow-sm">
                                {getRoundLabel(rNum)}
                            </span>
                        </div>
                        <div className="flex-1 flex flex-col justify-around py-2 gap-4 md:gap-6">
                            {roundMatches.filter(m => !m.is3rdPlace).map((match) => (
                                <div key={match.id} className="relative transition-all duration-300">
                                    <p className="absolute -top-4 left-1 text-[12px] md:text-[10px] font-black text-slate-300 uppercase">{match.round === Math.log2(teamCount) ? "결승" : ""}</p>
                                    <MatchCard
                                      match={match}
                                      onSetScore={handleSetScore}
                                      isSmall={teamCount > 16}
                                      totalRounds={Math.log2(teamCount)}
                                      selectionMode={selectionMode}
                                      isAssigned={assignedMatchIds.includes(match.id)}
                                      onSelectMatch={(id) => {
                                        onSelectMatch?.(id);
                                        onOpenChange(false);
                                      }}
                                    />
                                </div>
                            ))}

                            {isFinalRound && (
                                <div className="mt-8 border-t-2 border-dashed border-slate-100 pt-8">
                                    <div className="flex items-center gap-2 mb-4 justify-center">
                                        <Medal className="h-3 w-3 text-slate-300" />
                                        <span className="text-[12px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">3위 결정전</span>
                                    </div>
                                    {roundMatches.filter(m => m.is3rdPlace).map((match) => (
                                        <MatchCard
                                          key={match.id}
                                          match={match}
                                          onSetScore={handleSetScore}
                                          isSmall={teamCount > 16}
                                          totalRounds={Math.log2(teamCount)}
                                          selectionMode={selectionMode}
                                          isAssigned={assignedMatchIds.includes(match.id)}
                                          onSelectMatch={(id) => {
                                            onSelectMatch?.(id);
                                            onOpenChange(false);
                                          }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
          </div>
        </div>

        {!selectionMode && (
          <div className="p-4 md:p-6 bg-white border-t border-slate-100 flex items-center justify-between shrink-0">
              <div className="hidden md:flex items-center gap-6">
                  <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                      <span className="text-[12px] md:text-[10px] font-black text-slate-500 uppercase">LIVE</span>
                  </div>
                  <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      <span className="text-[12px] md:text-[10px] font-black text-slate-500 uppercase">FINISH</span>
                  </div>
                  <p className="text-[12px] md:text-[10px] font-bold text-slate-300 ml-4">4강 패자는 자동으로 3위 결정전에 배치됩니다.</p>
              </div>
              <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
                  <Button variant="outline" className="flex-1 md:flex-none h-10 px-4 md:px-6 text-[12px] md:text-[10px] font-black rounded-xl border-2 border-slate-100 hover:bg-slate-50">
                      PDF 내보내기
                  </Button>
                  <Button className="flex-2 md:flex-none h-10 px-6 md:px-10 text-[12px] md:text-[10px] font-black rounded-xl bg-blue-600 text-white shadow-lg active:scale-95" onClick={() => onOpenChange(false)}>
                      확인
                  </Button>
              </div>
          </div>
        )}

        {selectionMode && (
          <div className="p-4 md:p-6 bg-white border-t border-slate-100 flex items-center justify-end shrink-0">
              <Button variant="outline" className="h-10 px-6 text-[12px] md:text-[10px] font-black rounded-xl border-2 border-slate-100" onClick={() => onOpenChange(false)}>
                  취소
              </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function MatchCard({
  match,
  onSetScore,
  isSmall,
  totalRounds,
  selectionMode = false,
  isAssigned = false,
  onSelectMatch,
}: {
  match: Match;
  onSetScore: (id: string, sA: number, sB: number, winnerId: string) => void;
  isSmall?: boolean;
  totalRounds: number;
  selectionMode?: boolean;
  isAssigned?: boolean;
  onSelectMatch?: (id: string) => void;
}) {
    const isLive = match.status === 'live';
    const isCompleted = match.status === 'completed';
    const isFinal = match.round === totalRounds && !match.is3rdPlace;
    const is3rd = match.is3rdPlace;
    const isSelectable = selectionMode && match.status === "pending" && !!match.teamA && !!match.teamB && !isAssigned;
    const isDisabled = selectionMode && !isSelectable;

    const cardContent = (
        <div className={cn(
            "rounded-xl md:rounded-2xl border-2 transition-all w-full bg-white overflow-hidden relative",
            isSmall ? "p-2 md:p-3" : "p-3 md:p-4",
            // 선택 모드
            isSelectable && "cursor-pointer hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-100 ring-0 hover:ring-2 hover:ring-emerald-200 active:scale-[0.98]",
            isDisabled && "opacity-40 cursor-not-allowed",
            // 일반 모드
            !selectionMode && (
              isFinal ? "border-amber-300 shadow-xl shadow-amber-200/40 bg-gradient-to-br from-white to-amber-50/20 ring-4 ring-amber-100/30 cursor-pointer hover:shadow-xl active:scale-[0.98]" :
              is3rd ? "border-slate-200 shadow-sm opacity-85 cursor-pointer" :
              isLive ? "border-blue-200 shadow-lg ring-4 ring-blue-50/50 cursor-pointer" :
              isCompleted ? "border-white shadow-sm cursor-pointer" :
              "border-transparent bg-white/60 shadow-sm opacity-90 cursor-pointer"
            ),
            !selectionMode && !isFinal && !is3rd && !isLive && !isCompleted && "border-slate-100",
        )}>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                    <span className={cn(
                        "text-[12px] md:text-[10px] font-black uppercase tracking-widest",
                        isFinal ? "text-amber-600" : "text-slate-300"
                    )}>
                        {isFinal ? "최종 결승전" : is3rd ? "3위 결정전" : match.id}
                    </span>
                    {isFinal && <Trophy className="h-3 w-3 text-amber-500" />}
                </div>
                <div className="flex items-center gap-1">
                  {isSelectable && <MousePointerClick className="h-3 w-3 text-emerald-400" />}
                  {isAssigned && <span className="text-[10px] font-black text-blue-400 uppercase">진행중</span>}
                  {!selectionMode && (isCompleted ? <CheckCircle2 className="h-3 w-3 text-emerald-500" /> : isLive ? <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" /> : null)}
                </div>
            </div>

            <div className={cn("space-y-2 relative z-10", isSmall ? "space-y-1" : "space-y-3")}>
                <div className={cn(
                    "flex items-center justify-between gap-2 transition-opacity",
                    (match.winnerId && match.winnerId !== match.teamA?.id && !isFinal) && "opacity-30"
                )}>
                    <div className="flex-1 min-w-0 flex items-center gap-2">
                        <p className={cn(
                            "font-black truncate leading-tight",
                            isFinal ? (isSmall ? "text-[11px]" : "text-[13px] md:text-[14px]") : (isSmall ? "text-[10px]" : "text-[11px] lg:text-[12px]"),
                            match.winnerId === match.teamA?.id ? (isFinal ? "text-amber-600" : is3rd ? "text-slate-900" : "text-blue-600") : "text-slate-900"
                        )}>
                            {match.teamA?.name || "대기중"}
                        </p>
                        {isCompleted && isFinal && match.winnerId === match.teamA?.id && <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[12px] md:text-[10px] font-black px-1 py-0 rounded-sm shrink-0">1등</Badge>}
                        {isCompleted && isFinal && match.winnerId !== match.teamA?.id && <Badge className="bg-slate-100 text-slate-800 border-slate-300 text-[12px] md:text-[10px] font-black px-1 py-0 rounded-sm shrink-0">2등</Badge>}
                        {isCompleted && is3rd && match.winnerId === match.teamA?.id && <Badge className="bg-orange-50 text-orange-700 border-orange-100 text-[12px] md:text-[10px] font-black px-1 py-0 rounded-sm shrink-0">3등</Badge>}
                    </div>
                    <span className={cn(
                        "font-black text-center min-w-[20px]",
                        isSmall ? "text-xs" : "text-sm md:text-base",
                        match.winnerId === match.teamA?.id ? (isFinal ? "text-amber-600" : is3rd ? "text-slate-900" : "text-blue-600") : "text-slate-400"
                    )}>
                        {match.scoreA ?? "-"}
                    </span>
                </div>

                <div className={cn("h-px", isFinal ? "bg-amber-100" : "bg-slate-50")} />

                <div className={cn(
                    "flex items-center justify-between gap-2 transition-opacity",
                    (match.winnerId && match.winnerId !== match.teamB?.id && !isFinal) && "opacity-30"
                )}>
                    <div className="flex-1 min-w-0 flex items-center gap-2">
                        <p className={cn(
                            "font-black truncate leading-tight",
                            isFinal ? (isSmall ? "text-[11px]" : "text-[13px] md:text-[14px]") : (isSmall ? "text-[10px]" : "text-[11px] lg:text-[12px]"),
                            match.winnerId === match.teamB?.id ? (isFinal ? "text-amber-600" : is3rd ? "text-slate-900" : "text-blue-600") : "text-slate-900"
                        )}>
                            {match.teamB?.name || "대기중"}
                        </p>
                        {isCompleted && isFinal && match.winnerId === match.teamB?.id && <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[12px] md:text-[10px] font-black px-1 py-0 rounded-sm shrink-0">1등</Badge>}
                        {isCompleted && isFinal && match.winnerId !== match.teamB?.id && <Badge className="bg-slate-100 text-slate-800 border-slate-300 text-[12px] md:text-[10px] font-black px-1 py-0 rounded-sm shrink-0">2등</Badge>}
                        {isCompleted && is3rd && match.winnerId === match.teamB?.id && <Badge className="bg-orange-50 text-orange-700 border-orange-100 text-[12px] md:text-[10px] font-black px-1 py-0 rounded-sm shrink-0">3등</Badge>}
                    </div>
                    <span className={cn(
                        "font-black text-center min-w-[20px]",
                        isSmall ? "text-xs" : "text-sm md:text-base",
                        match.winnerId === match.teamB?.id ? (isFinal ? "text-amber-600" : is3rd ? "text-slate-900" : "text-blue-600") : "text-slate-400"
                    )}>
                        {match.scoreB ?? "-"}
                    </span>
                </div>
            </div>
        </div>
    );

    // 선택 모드: Popover 없이 클릭만
    if (selectionMode) {
        return (
            <div onClick={() => isSelectable && onSelectMatch?.(match.id)}>
                {cardContent}
            </div>
        );
    }

    // 일반 모드: Popover로 점수 입력
    return (
        <Popover>
            <PopoverTrigger className="text-left outline-none block w-full">
                {cardContent}
            </PopoverTrigger>
            {(match.teamA && match.teamB) && (
                <PopoverContent className="w-64 p-4 rounded-2xl border-2 border-white shadow-2xl z-[100]">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                             <Trophy className="h-3 w-3 text-yellow-500" />
                             <p className="text-[12px] md:text-[10px] font-black text-slate-900 uppercase">경기 결과 입력</p>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-[12px] md:text-[10px] font-bold truncate flex-1">{match.teamA.name}</span>
                                <Input id={`score-a-${match.id}`} type="number" className="h-8 w-16 text-right font-black text-[12px] md:text-[10px]" defaultValue={match.scoreA || ""} />
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-[12px] md:text-[10px] font-bold truncate flex-1">{match.teamB.name}</span>
                                <Input id={`score-b-${match.id}`} type="number" className="h-8 w-16 text-right font-black text-[12px] md:text-[10px]" defaultValue={match.scoreB || ""} />
                            </div>
                        </div>
                        <Button className="w-full h-9 bg-blue-600 text-white font-black text-[12px] md:text-[10px] rounded-xl" onClick={() => {
                            const sA = parseInt((document.getElementById(`score-a-${match.id}`) as HTMLInputElement).value) || 0;
                            const sB = parseInt((document.getElementById(`score-b-${match.id}`) as HTMLInputElement).value) || 0;
                            const winner = sA > sB ? match.teamA?.id : match.teamB?.id;
                            if (winner) onSetScore(match.id, sA, sB, winner);
                        }}>승자 확정 및 저장</Button>
                    </div>
                </PopoverContent>
            )}
        </Popover>
    );
}
