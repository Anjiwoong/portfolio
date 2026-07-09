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
      "다양한 플랫폼 환경의 시스템 자산을 대상으로 보안 컨설팅과 동일한 수준의 취약점 진단을 자동으로 수행하는 솔루션.",
    highlights: [
      "GraphQL Code Generator로 타입 안정성 100% 확보",
      "실시간 진단 모니터링 구현",
      "공통 컴포넌트 14종 라이브러리 구축",
    ],
    details: [
      { label: "역할", content: "전체 프론트엔드 개발 담당 (1인)" },
      { label: "자산 관리", content: "정보자산/물리자산 통합 UI, 계층형 카테고리 Tree 구조, 그룹 검색/필터링 모달" },
      { label: "진단 프로세스", content: "진단 생성/실행 화면, 실시간 진행상황 모니터링, 로그 뷰어" },
      { label: "진단 결과", content: "취약점 상세 분석(다중 레벨 드릴다운), 변경 이력 관리, 코멘트 시스템" },
      { label: "대시보드/통계", content: "Chart.js 활용 데이터 시각화, 심각도별 분포 차트, Top 10 랭킹" },
      { label: "템플릿 관리", content: "CRUD 기능, CodeMirror 스크립트 편집기, 규정 분류별 검색, 일괄 처리" },
      { label: "기술 포인트", content: "Apollo Client 정규화된 캐시 활용, Recoil 전역 상태 최적화, ESLint + Prettier + Husky 코드 품질 자동화" },
    ],
    tags: ["React 18", "TypeScript", "GraphQL", "Apollo Client", "Recoil", "Styled-Components", "Ant Design", "Vite"],
    github: null,
    demo: null,
  },
  {
    title: "i-SeMOS",
    subtitle: "통합 접근제어 보안 솔루션",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "시스템에 접근하는 계정의 권한 및 접근을 통합 관리하여 내부 보안을 강화하는 솔루션. 레거시(jQuery) 분석부터 신규 프론트엔드 아키텍처 설계까지 주도.",
    highlights: [
      "jQuery → React 전환으로 유지보수성 개선",
      "JSESSIONId → JWT 전환으로 보안 강화",
      "xterm.js로 SSH 세션 녹화/재생 구현",
    ],
    details: [
      { label: "역할", content: "레거시 분석부터 신규 아키텍처 설계까지 주도 (1인)" },
      { label: "마이그레이션", content: "jQuery → React 18 전환: 레거시 시스템을 모던 SPA로 완전히 재개발" },
      { label: "인증 전환", content: "JSESSIONId → JWT: 세션 기반에서 토큰 기반으로 보안 강화, Access/Refresh Token 구조" },
      { label: "웹 터미널", content: "xterm.js 활용 SSH/RDP 세션 실시간 모니터링 및 재생 기능 구현, ANSI 코드 파싱" },
      { label: "서버 상태", content: "React Query 도입으로 API 효율적 관리, 캐싱 전략으로 서버 부하 감소" },
      { label: "기술 포인트", content: "컴포넌트 기반 아키텍처로 유지보수성 향상, Recoil Tree 구조 상태 관리 최적화" },
    ],
    tags: ["React 18", "TypeScript", "React Query", "Recoil", "xterm.js", "Styled-Components", "Ant Design"],
    github: null,
    demo: null,
  },
  {
    title: "F-APIm Security",
    subtitle: "API 보안 위협 AI 탐지 플랫폼",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "OWASP API Security Top 10 기준 API 보안 위협을 AI로 탐지하고 대응하는 통합 플랫폼. 2025 I-SEC 국제 시큐리티 콘퍼런스 시연.",
    highlights: [
      "React Flow로 마이크로서비스 API 플로우 시각화",
      "ECharts Geo Chart로 전 세계 공격 패턴 분석",
      "한/영 다국어 지원",
    ],
    details: [
      { label: "역할", content: "API Discovery부터 보안 태세 관리, 위협 탐지까지 전체 화면 개발" },
      { label: "플로우 시각화", content: "React Flow 활용 마이크로서비스 간 API 호출 플로우를 직관적으로 시각화" },
      { label: "지리적 분석", content: "ECharts Geo Chart로 전 세계 공격 패턴 분석, Pie/Bar/Radar 등 다양한 차트 구현" },
      { label: "다국어", content: "i18next 활용 한/영 실시간 언어 전환, 번역 파일 모듈화 관리" },
      { label: "다크모드", content: "Styled-Components ThemeProvider 활용 테마 전환, 모든 차트 및 UI 대응" },
      { label: "컨퍼런스", content: "2025 I-SEC 국제 시큐리티 콘퍼런스 시연 참가" },
    ],
    tags: ["React 18", "TypeScript", "GraphQL", "React Flow", "ECharts", "i18next", "Styled-Components"],
    github: null,
    demo: null,
  },
  {
    title: "KOTSA Dashboard",
    subtitle: "도로교통공단 시스템 모니터링 대시보드",
    company: "(주)소프트프릭",
    period: "2023.10 ~ 현재",
    description:
      "도로교통공단 시스템의 실시간 성능/상태를 모니터링하는 대시보드. Prometheus 메트릭 수집부터 실시간 차트 시각화까지 전체 개발 담당.",
    highlights: [
      "5초 간격 자동 갱신 실시간 모니터링",
      "Nivo Sunburst로 계층형 API 호출 분포 시각화",
      "PromQL 쿼리 최적화",
    ],
    details: [
      { label: "역할", content: "Prometheus 메트릭 수집부터 실시간 차트 시각화까지 전체 대시보드 개발" },
      { label: "실시간 모니터링", content: "TPS, CPU/Memory/Disk, MQ 상태 등 통합 모니터링, 5초 간격 자동 갱신" },
      { label: "시각화", content: "ApexCharts Line Chart(TPS), Nivo Sunburst(계층형 API 호출 분포), Progress(MQ 단계)" },
      { label: "API 분석", content: "API 성공/실패 Top 10 리스트 및 상세 모달, 장애 조기 감지" },
      { label: "성능 최적화", content: "React Query 폴링 최적화, PromQL 쿼리 최적화, useMemo/useCallback 활용 대용량 실시간 데이터 렌더링" },
    ],
    tags: ["React 18", "TypeScript", "Recoil", "Prometheus", "ApexCharts", "Nivo", "Ant Design"],
    github: null,
    demo: null,
  },
  {
    title: "Winus_Delivery",
    subtitle: "배송관리 하이브리드 앱",
    company: "주식회사 아이로브",
    period: "2023.03 ~ 2023.07",
    description:
      "Cordova 기반의 배송관리 앱 WINUS_DELIVERY를 Ionic/Vue3를 사용해 하이브리드 앱으로 전환하는 프로젝트. 다양한 모바일 기기 환경에 대응하는 반응형 UI 구축.",
    highlights: [
      "바코드 스캔·사인·사진 촬영 네이티브 기능 구축",
      "로딩 인디케이터로 반복 API 호출 오류 방지",
      "Zeplin 활용 디자이너와 UI/UX 협업",
    ],
    details: [
      { label: "역할", content: "Cordova → Ionic/Vue3 하이브리드 앱 전환 개발" },
      { label: "네이티브 기능", content: "Capacitor 활용 바코드 스캔, 사인 기능, 사진 촬영 및 앨범 선택 구현" },
      { label: "UX 개선", content: "로딩 인디케이터 적용으로 사용자 반복 API 호출에 의한 오류 방지" },
      { label: "반응형 UI", content: "다양한 모바일 기기 해상도 대응 반응형 UI 구축" },
      { label: "협업", content: "Zeplin을 이용한 디자이너 협업 및 UI/UX 구축" },
    ],
    tags: ["Ionic", "Vue3", "TypeScript", "Capacitor", "Android Studio"],
    github: null,
    demo: null,
  },
  {
    title: "Winus_Web",
    subtitle: "배송관리 웹 시스템 리뉴얼",
    company: "주식회사 아이로브",
    period: "2023.03 ~ 2023.07",
    description:
      "Velocity·jQuery 기반의 배송관리 시스템 WINUS_WEB을 Vue3 Composition API로 전환하고 새로운 UI/UX로 리뉴얼하는 프로젝트.",
    highlights: [
      "Velocity/jQuery → Vue3 Composition API 전환",
      "Pinia로 전역 상태 관리 구축",
      "다양한 언어를 지원하는 다국어 처리 구현",
    ],
    details: [
      { label: "역할", content: "레거시 시스템 Vue3 전환 및 신규 UI/UX 개발" },
      { label: "마이그레이션", content: "Velocity/jQuery → Vue3 Composition API 전환, 선언형 UI로 패러다임 전환" },
      { label: "상태 관리", content: "Pinia를 사용한 전역 상태 구축" },
      { label: "스타일링", content: "SASS 전처리기 활용 다양한 mixin·변수 사용, 다양한 포맷의 그리드 기능 구축" },
      { label: "다국어", content: "다양한 언어를 지원하는 i18n 다국어 처리 기능 구축" },
      { label: "협업", content: "Figma·Zeplin을 이용한 디자이너 협업 및 UI/UX 구축" },
    ],
    tags: ["Vue3", "TypeScript", "Pinia", "Sass", "Vue-Router"],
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
                <CardTitle className="text-lg group-hover:text-blue-300 transition-colors">{project.title}</CardTitle>
                <span className="text-xs text-muted-foreground whitespace-nowrap pt-0.5">{project.period}</span>
              </div>
              <p className="text-xs text-muted-foreground/80">{project.company}</p>
              <p className="text-sm text-muted-foreground">{project.subtitle}</p>
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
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
        {/* 헤더 */}
        <DialogHeader className="mb-6">
          <div className="flex items-start justify-between gap-4 pr-6">
            <div className="space-y-2">
              <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
              <p className="text-xs text-muted-foreground">{project.company}</p>
              <p className="text-base text-blue-400">{project.subtitle}</p>
            </div>
            <span className="shrink-0 rounded-full border border-border/50 bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
              {project.period}
            </span>
          </div>
        </DialogHeader>

        <Separator className="mb-6" />

        <div className="space-y-8">
          {/* 프로젝트 설명 */}
          <p className="text-sm text-muted-foreground leading-7">{project.description}</p>

          {/* 상세 내용 */}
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

          {/* 기술 스택 */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tech Stack</p>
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
          <p className="mt-4 text-muted-foreground text-sm">카드를 클릭하면 상세 내용을 볼 수 있습니다</p>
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
