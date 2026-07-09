"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/animate";
import Link from "next/link";

type Project = {
  title: string;
  subtitle: string;
  company: string;
  period: string;
  description: string;
  conference?: string;
  highlights: string[];
  details: { label: string; content: string }[];
  tags: string[];
  github: string | null;
  demo: string | null;
};

const projects: Project[] = [
  {
    title: "F-Avata CCE",
    subtitle: "보안 취약점 자동 진단 시스템",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "다양한 플랫폼 환경의 시스템 자산을 대상으로, 국내·외 법령·컴플라이언스를 준수하는 취약점 진단을 자동화하는 솔루션.",
    conference: "STK 2026 컨퍼런스 시연",
    highlights: [
      "GraphQL Code Generator로 런타임 타입 이슈 약 80% 감소",
      "공통 컴포넌트 14종 → 신규 화면 UI 작업량 약 30~40% 절감",
      "실시간 진단 모니터링으로 상태 확인을 수 초 단위 자동 갱신",
    ],
    details: [
      { label: "역할", content: "전체 프론트엔드" },
      {
        label: "Scope",
        content: "자산 관리 · 진단 프로세스 · 결과 분석 · 대시보드 · 템플릿 · 권한/감사",
      },
      {
        label: "성과",
        content:
          "GraphQL Code Generator로 API 타입 오류를 배포 전 차단 · 실시간 진단 모니터링 · 공통 컴포넌트 14종 구축 · 커스텀 대시보드로 심각도·자산 현황을 1화면에서 파악",
      },
      {
        label: "기술 포인트",
        content:
          "Apollo Client 정규화 캐시로 자산·진단·결과 간 서버 상태 일관성 유지 · GraphQL Code Generator + ESLint/Prettier/Husky로 타입·코드 품질을 파이프라인에서 강제",
      },
    ],
    tags: ["React 18", "TypeScript", "GraphQL", "Apollo Client", "Recoil", "Ant Design", "Vite"],
    github: null,
    demo: null,
  },
  {
    title: "i-SeMOS",
    subtitle: "계정·접근 통합 관리 솔루션",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "시스템 접근 계정·권한을 통합 관리해 내부 보안을 강화하고, 내부자 정보 유출에 사전 대응하는 솔루션. 레거시(jQuery) 분석부터 신규 FE 아키텍처 설계까지 주도.",
    conference: "STK 2026 컨퍼런스 시연",
    highlights: [
      "jQuery → React 18 SPA 전환으로 수정 사이클 수일 → 수시간",
      "JSESSIONID → JWT 전환 + 자동 갱신으로 세션·확장성 이슈 해소",
      "xterm.js SSH 세션 녹화·재생으로 보안 감사 추적 가능",
    ],
    details: [
      { label: "역할", content: "레거시 분석 → 신규 FE 아키텍처 설계·전환 주도" },
      {
        label: "Scope",
        content: "인증/권한 · 시스템·사용자 그룹 Tree · SSH/RDP 세션 모니터링·재생",
      },
      {
        label: "성과",
        content:
          "jQuery → React 18 전면 전환 · JWT(Access/Refresh) + 자동 갱신 · SSH 세션 녹화·재생 · React Query 캐싱으로 목록·상세 체감 로딩 약 20~30% 개선",
      },
      {
        label: "기술 포인트",
        content:
          "Access/Refresh Token JWT 자동 갱신으로 세션 만료 UX·보안 개선 · xterm.js + ANSI 파싱으로 웹 SSH 세션 실시간 출력·재생",
      },
    ],
    tags: ["React 18", "TypeScript", "React Query", "Recoil", "xterm.js", "Ant Design", "Vite"],
    github: null,
    demo: null,
  },
  {
    title: "F-APIm Security",
    subtitle: "API 보안 통합 플랫폼",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "OWASP API Security Top 10 기준 API 보안 위협을 AI로 탐지·대응하는 통합 플랫폼.",
    conference: "I-SEC 2025 · STK 2026 컨퍼런스 시연",
    highlights: [
      "React Flow로 MSA API 호출을 노드·엣지 1장으로 시각화",
      "ECharts Geo Chart로 전 세계 공격 패턴 → 콘퍼런스 핵심 데모",
      "i18next 한/영 · ThemeProvider 다크모드 전 UI 대응",
    ],
    details: [
      { label: "역할", content: "API Discovery · 보안 태세 · 위협 탐지 전체 화면" },
      {
        label: "Scope",
        content: "API 플로우 시각화 · 지리적 공격 분석 · 다국어 · 다크모드",
      },
      {
        label: "성과",
        content:
          "React Flow로 MSA API 관계 시각화 · ECharts Geo Chart 지도 기반 공격 분석 · 한/영 즉시 전환 · 다크모드로 차트·테이블·폼 일괄 대응",
      },
      {
        label: "기술 포인트",
        content:
          "React Flow로 마이크로서비스 API 호출을 인터랙티브 그래프로 표현 · GraphQL 커스텀 훅·캐싱으로 Discovery·위협 화면 요청 효율화",
      },
    ],
    tags: ["React 18", "TypeScript", "GraphQL", "React Flow", "ECharts", "i18next"],
    github: null,
    demo: null,
  },
  {
    title: "KOTSA Dashboard",
    subtitle: "도로교통공단 시스템 모니터링 대시보드",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "도로교통공단 시스템의 실시간 성능·상태를 모니터링하는 대시보드. Prometheus 메트릭 수집부터 실시간 차트까지 전체 개발.",
    highlights: [
      "5초 간격 자동 갱신으로 장애 인지 수분 → 수십 초",
      "CPU/Memory/Disk · TPS · MQ · API Top 10 단일 대시보드 통합",
      "React Query 폴링·캐싱으로 실시간 차트 끊김 최소화",
    ],
    details: [
      { label: "역할", content: "PromQL 수집 → 실시간 차트까지 전체 대시보드" },
      {
        label: "Scope",
        content: "TPS · 서버 리소스 · MQ · API Top 10 · 계층형 호출 분포",
      },
      {
        label: "성과",
        content:
          "5초 간격 자동 갱신 · 리소스·TPS·MQ·API를 단일 대시보드로 통합 · Nivo Sunburst로 병목 API 즉시 식별",
      },
      {
        label: "기술 포인트",
        content:
          "React Query refetchInterval + 캐싱으로 5초 폴링 안정 유지 · PromQL 쿼리 최적화로 실시간 렌더링 부하 감소",
      },
    ],
    tags: ["React 18", "TypeScript", "React Query", "Recoil", "Prometheus", "ApexCharts", "Nivo"],
    github: null,
    demo: null,
  },
  {
    title: "Winus Delivery",
    subtitle: "배송관리 하이브리드 앱",
    company: "주식회사 아이로브",
    period: "2023.03 ~ 2023.07",
    description:
      "Cordova 기반 배송관리 앱을 Ionic/Vue 하이브리드 앱으로 전환. 스캔·사인·카메라 등 네이티브 기능을 웹 코드베이스에서 통합 관리.",
    highlights: [
      "Cordova → Ionic/Vue 하이브리드 전환",
      "로딩 인디케이터로 중복 API 호출·오류 감소",
      "공통 컴포넌트로 반복 UI 작업 약 절반 축소",
    ],
    details: [
      { label: "역할", content: "Cordova → Ionic/Vue 하이브리드 앱 전환 개발" },
      {
        label: "성과",
        content:
          "스캔·사인·카메라 통합 · 중복 API 차단 · 공통 컴포넌트로 반복 UI 약 절반 축소 · 다양한 기기 해상도 대응",
      },
    ],
    tags: ["Ionic", "Vue 3", "TypeScript", "Capacitor", "Android Studio"],
    github: null,
    demo: null,
  },
  {
    title: "Winus Web",
    subtitle: "배송관리 웹 시스템 리뉴얼",
    company: "주식회사 아이로브",
    period: "2023.03 ~ 2023.07",
    description:
      "Velocity·jQuery 기반 배송관리 웹을 Vue 3 Composition API와 신규 UI/UX로 전환.",
    highlights: [
      "Velocity/jQuery → Vue 3 Composition API 전환",
      "Pinia 전역 상태로 화면 간 상태·다국어·그리드 중앙 관리",
      "Figma·Zeplin 기반 디자이너 협업",
    ],
    details: [
      { label: "역할", content: "레거시 시스템 Vue 3 전환 및 신규 UI/UX 개발" },
      {
        label: "성과",
        content:
          "Vue 3 전환으로 유지보수성 개선 · Pinia 전역 상태 · Sass mixin·변수 체계화 · 다국어·그리드 · Figma/Zeplin 협업",
      },
    ],
    tags: ["Vue 3", "TypeScript", "Pinia", "Sass", "Vue Router"],
    github: null,
    demo: null,
  },
];

function ProjectModal({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger className="w-full h-full text-left">
        <Card className="flex flex-col border-border/50 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full cursor-pointer group">
          <CardHeader>
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-lg group-hover:text-blue-300 transition-colors">
                  {project.title}
                </CardTitle>
                <span className="text-xs text-muted-foreground whitespace-nowrap pt-0.5">
                  {project.period}
                </span>
              </div>
              <p className="text-xs text-muted-foreground/80">{project.company}</p>
              <p className="text-sm text-muted-foreground">{project.subtitle}</p>
              {project.conference && (
                <p className="text-xs text-emerald-400/90 pt-0.5">{project.conference}</p>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>
            <ul className="space-y-1">
              {project.highlights.map((h) => (
                <li key={h} className="text-xs text-muted-foreground flex gap-2">
                  <span className="text-primary mt-0.5">▸</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            <p className="text-xs text-blue-400/70 group-hover:text-blue-400 transition-colors">
              클릭하여 자세히 보기 →
            </p>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="!max-w-3xl max-h-[88vh] overflow-y-auto !p-8 !gap-0">
        <DialogHeader className="mb-6">
          <div className="flex items-start justify-between gap-4 pr-6">
            <div className="space-y-2">
              <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
              <p className="text-xs text-muted-foreground">{project.company}</p>
              <p className="text-base text-blue-400">{project.subtitle}</p>
              {project.conference && (
                <p className="text-sm text-emerald-400">{project.conference}</p>
              )}
            </div>
            <span className="shrink-0 rounded-full border border-border/50 bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
              {project.period}
            </span>
          </div>
        </DialogHeader>

        <Separator className="mb-6" />

        <div className="space-y-8">
          <p className="text-sm text-muted-foreground leading-7">{project.description}</p>

          <div className="space-y-5">
            {project.details.map((d) => (
              <div key={d.label} className="grid grid-cols-[110px_1fr] gap-4 text-sm">
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider pt-0.5">
                  {d.label}
                </span>
                <span className="text-muted-foreground leading-7">{d.content}</span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {(project.github || project.demo) && (
          <DialogFooter className="mt-6 gap-2">
            {project.github && (
              <Button
                render={<Link href={project.github} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
                variant="outline"
              >
                GitHub
              </Button>
            )}
            {project.demo && (
              <Button
                render={<Link href={project.demo} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
              >
                Demo
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <FadeUp>
        <div className="mb-14 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-blue-400 mb-3">
            Projects
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">프로젝트</h2>
          <p className="mt-4 text-muted-foreground text-sm">
            카드를 클릭하면 상세 내용을 볼 수 있습니다
          </p>
        </div>
      </FadeUp>

      <StaggerContainer className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.title}>
            <ProjectModal project={project} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
