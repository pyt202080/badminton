"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

export default function TestPage() {
  return (
    <div className="container mx-auto py-10 space-y-10">
      <h1 className="text-3xl font-bold">shadcn/ui Component Verification</h1>
      
      {/* 1. Buttons & Badges */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold border-b pb-2">Buttons & Badges</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button>Default Button</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Badge>Default Badge</Badge>
          <Badge variant="secondary">Secondary Badge</Badge>
        </div>
      </section>

      {/* 2. Cards & Forms */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold border-b pb-2">Cards & Forms</h2>
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>새 대회 등록</CardTitle>
            <CardDescription>대회 정보를 입력해 주세요.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">대회명</Label>
              <Input id="title" placeholder="대회 이름을 입력하세요" />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="terms" />
              <Label htmlFor="terms">약관에 동의합니다</Label>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">등록하기</Button>
          </CardFooter>
        </Card>
      </section>

      {/* 3. Tabs */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold border-b pb-2">Tabs</h2>
        <Tabs defaultValue="tournament" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="tournament">대회 정보</TabsTrigger>
            <TabsTrigger value="bracket">대진표</TabsTrigger>
            <TabsTrigger value="ranking">랭킹</TabsTrigger>
          </TabsList>
          <TabsContent value="tournament">대회 정보를 여기서 확인하세요.</TabsContent>
          <TabsContent value="bracket">대진표를 여기서 확인하세요.</TabsContent>
          <TabsContent value="ranking">현재 랭킹을 확인하세요.</TabsContent>
        </Tabs>
      </section>

      {/* 4. Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold border-b pb-2">Table</h2>
        <Table>
          <TableCaption>최근 등록된 참가자 목록</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>이름</TableHead>
              <TableHead>소속 클럽</TableHead>
              <TableHead>상태</TableHead>
              <TableHead className="text-right">등록일</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">홍길동</TableCell>
              <TableCell>민턴조아</TableCell>
              <TableCell><Badge>참가확정</Badge></TableCell>
              <TableCell className="text-right">2026-03-15</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">이영희</TableCell>
              <TableCell>셔틀콕스</TableCell>
              <TableCell><Badge variant="outline">대기중</Badge></TableCell>
              <TableCell className="text-right">2026-03-16</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
