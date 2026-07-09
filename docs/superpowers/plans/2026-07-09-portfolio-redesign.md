# Portfolio Cool Signal Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 안지웅 포트폴리오를 Cool Signal 비주얼 + 케이스 스터디형 원페이지로 리디자인한다.

**Architecture:** 기존 Next.js App Router 원페이지 구조를 유지한다. `DESIGN.md` 토큰 계약을 먼저 고정한 뒤 `globals.css` / `layout.tsx`에 반영하고, 섹션을 Hero → Focus → Case Studies → Contact 순으로 교체한다. 프로젝트 상세는 기존 Dialog 모달을 재사용한다. 독립 `Skills` 섹션과 터미널 히어로는 제거한다.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, framer-motion, Google Fonts (Syne, IBM Plex Sans, JetBrains Mono)

**Spec:** `docs/superpowers/specs/2026-07-09-portfolio-redesign-design.md`

---

## File Map

| File | Responsibility |
| --- | --- |
| `DESIGN.md` | Cool Signal 토큰 계약 (색/타이포/간격/모션/깊이) |
| `src/app/layout.tsx` | 폰트 로드, `dark` 클래스 제거, CSS 변수 연결 |
| `src/app/globals.css` | shadcn 토큰을 Cool Signal로 재매핑, 배경 글로우 제거 |
| `src/app/page.tsx` | 섹션 조합: Navbar, Hero, Focus, Projects, Contact, Footer |
| `src/components/layout/Navbar.tsx` | Work / Focus / Contact 네비, 라이트 톤 |
| `src/components/layout/Footer.tsx` | 미니멀 푸터, max-width 정렬 |
| `src/components/sections/Hero.tsx` | 좌 소개 / 우 Selected Work (터미널 제거) |
| `src/components/sections/Focus.tsx` | About+Skills 압축 블록 (신규) |
| `src/components/sections/Projects.tsx` | Featured + 나머지 케이스, 모달 유지 |
| `src/components/sections/Contact.tsx` | 짧은 CTA + 링크 |
| `src/components/sections/About.tsx` | 삭제 (Focus로 대체) |
| `src/components/sections/Skills.tsx` | 삭제 (Focus로 흡수) |
| `src/data/projects.ts` | 프로젝트 데이터 + featured/problem/role/outcome 필드 (신규 추출) |

Verification note: 이 레포에는 테스트 러너가 없다. 각 태스크는 `npm run build`(또는 해당 파일 기준 lint)와 브라우저 확인으로 검증한다. 단위 테스트 인프라는 이 플랜 범위 밖이다.

---

### Task 1: DESIGN.md 토큰 계약

**Files:**
- Create: `DESIGN.md`
- Reference: `docs/superpowers/specs/2026-07-09-portfolio-redesign-design.md`

- [ ] **Step 1: Create `DESIGN.md` with Cool Signal tokens**

```markdown
# DESIGN.md — Cool Signal

## 1. Atmosphere
차가운 오프화이트 지면 위에서 이름과 케이스 스터디가 또렷하게 읽히는 포트폴리오.
포인트 컬러는 `#2563EB` 한 번만 강하게 쓰고, 글로우·세리프·크림 톤은 쓰지 않는다.

## 2. Color
| Token | Hex | CSS | Role |
| --- | --- | --- | --- |
| Background | `#F4F6F8` | `--background` | Page |
| Surface | `#FFFFFF` | `--card`, `--popover` | Panels/modal |
| Surface muted | `#EEF2F6` | `--secondary`, `--muted` | Featured block |
| Text | `#101828` | `--foreground` | Primary text |
| Text muted | `#475467` | `--muted-foreground` | Body secondary |
| Text subtle | `#667085` | (utility) | Meta labels |
| Border | `#D0D5DD` | `--border`, `--input` | Dividers |
| Accent | `#2563EB` | `--primary` | CTA/links |
| On accent | `#FFFFFF` | `--primary-foreground` | Text on CTA |
| Ring | `#2563EB` | `--ring` | Focus ring |
| Destructive | `#DC2626` | `--destructive` | Errors only |

Contrast: `#101828` on `#F4F6F8` and `#FFFFFF` on `#2563EB` meet AA for body/UI.

## 3. Typography
- Display: Syne 700/800, tracking -0.04em
- Body/UI: IBM Plex Sans 400/500/600
- Label: JetBrains Mono 400/500, small uppercase/eyebrow only
- Ramp: display ~56–72px · h2 ~32–40px · body 16/1.6 · label 12–13px

## 4. Spacing
Base 4px. Section y-padding 96px (`py-24`). Content max-width 1120px (`max-w-5xl` → prefer `max-w-[70rem]` if needed). Gaps: 16/24/32/48.

## 5. Components
- Primary button: bg `--primary`, text white, radius 8px, hover slightly darker blue
- Secondary button: border `--border`, text `--foreground`, hover bg `--muted`
- Chip: border `--border`, text `--muted-foreground`, px-3 py-1
- Featured case: bg `--secondary`, no heavy shadow
- Case row: hairline top border, hover border/text accent shift

## 6. Motion
160–280ms ease-out. Fade/slide-up on enter only. No typewriter. `prefers-reduced-motion: reduce` disables transform travel.

## 7. Depth
Borders + tonal surfaces only. No multi-layer glow shadows.
```

- [ ] **Step 2: Commit**

```bash
git add DESIGN.md
git commit -m "docs: Cool Signal DESIGN.md 토큰 계약 추가"
```

---

### Task 2: Fonts + root theme (light)

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Replace Geist fonts with Syne / IBM Plex Sans / JetBrains Mono and remove `dark` class**

Update `src/app/layout.tsx` to:

```tsx
import type { Metadata } from "next";
import { Syne, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "안지웅 | Frontend Developer",
  description:
    "React · TypeScript 기반 보안 솔루션과 엔터프라이즈 대시보드를 설계·구현해온 프론트엔드 개발자 안지웅의 포트폴리오입니다.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${syne.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Verify build still resolves fonts**

Run: `npm run build`  
Expected: compile succeeds (styles may still look dark until Task 3). If font import names fail, fix to the exact `next/font/google` exports available in the installed Next version.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: Cool Signal 폰트 적용 및 dark 테마 제거"
```

---

### Task 3: globals.css Cool Signal tokens

**Files:**
- Modify: `src/app/globals.css`
- Reference: `DESIGN.md`

- [ ] **Step 1: Remap `:root` tokens and remove dark navy + radial glow**

In `src/app/globals.css`:

1. Keep `@import` and `@theme inline` structure.
2. In `@theme inline`, map:
   - `--font-sans: var(--font-sans);`
   - `--font-display: var(--font-display);`
   - `--font-mono: var(--font-mono);`
3. Replace `:root` colors with Cool Signal hex via oklch or hex (hex is fine if consistent):

```css
:root {
  --background: #f4f6f8;
  --foreground: #101828;
  --card: #ffffff;
  --card-foreground: #101828;
  --popover: #ffffff;
  --popover-foreground: #101828;
  --primary: #2563eb;
  --primary-foreground: #ffffff;
  --secondary: #eef2f6;
  --secondary-foreground: #101828;
  --muted: #eef2f6;
  --muted-foreground: #475467;
  --accent: #eef2f6;
  --accent-foreground: #101828;
  --destructive: #dc2626;
  --border: #d0d5dd;
  --input: #d0d5dd;
  --ring: #2563eb;
  --radius: 0.5rem;
}
```

4. Remove or neutralize `.dark { ... }` block (unused after layout change), or leave unused but do not rely on it.
5. In `@layer base` `body`, remove the radial-gradient background-image. Keep:

```css
body {
  @apply bg-background text-foreground font-sans;
}
```

6. Add utility for display font if needed:

```css
.font-display {
  font-family: var(--font-display), ui-sans-serif, system-ui, sans-serif;
}
```

- [ ] **Step 2: Visual check**

Run: `npm run dev` → open `http://localhost:3000`  
Expected: light gray page background, blue primary buttons if any, no navy glow. Old section layouts may still look mismatched — OK for now.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: globals.css를 Cool Signal 토큰으로 재매핑"
```

---

### Task 4: Extract project data

**Files:**
- Create: `src/data/projects.ts`
- Modify: `src/components/sections/Projects.tsx` (import only; layout rewrite in Task 7)

- [ ] **Step 1: Create `src/data/projects.ts` with typed projects and case fields**

Move the existing `projects` array from `Projects.tsx` into `src/data/projects.ts` and extend the type:

```ts
export type Project = {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  highlights: string[];
  details: { label: string; content: string }[];
  tags: string[];
  github: string | null;
  demo: string | null;
  featured?: boolean;
  problem: string;
  role: string;
  outcome: string;
  summaryTags: string[];
};

export const projects: Project[] = [
  {
    title: "F-Avata CCE",
    subtitle: "보안 취약점 자동 진단 시스템",
    period: "2023.10 ~ 현재",
    description:
      "다양한 플랫폼 환경의 시스템 자산을 대상으로 보안 컨설팅과 동일한 수준의 취약점 진단을 자동으로 수행하는 솔루션.",
    highlights: [
      "GraphQL Code Generator로 타입 안정성 100% 확보",
      "실시간 진단 모니터링 구현",
      "공통 컴포넌트 14종 라이브러리 구축",
    ],
    details: [
      /* keep existing detail rows from Projects.tsx unchanged */
    ],
    tags: [
      "React 18",
      "TypeScript",
      "GraphQL",
      "Apollo Client",
      "Recoil",
      "Styled-Components",
      "Ant Design",
      "Vite",
    ],
    github: null,
    demo: null,
    featured: true,
    problem: "복잡한 진단 결과를 운영자가 빠르게 읽고 조치할 수 있어야 했다.",
    role: "전체 프론트엔드 개발 담당 (1인)",
    outcome: "GraphQL 타입 안정성, 실시간 모니터링, 공통 컴포넌트 14종 구축",
    summaryTags: ["React", "TypeScript", "GraphQL", "Apollo", "Chart.js", "Vite"],
  },
  // remaining projects: featured omitted/false
  // each needs problem/role/outcome/summaryTags derived from existing highlights/details
];

export const featuredProject =
  projects.find((p) => p.featured) ?? projects[0];

export const otherProjects = projects.filter((p) => p.title !== featuredProject.title);

export const selectedWork = projects.slice(0, 3);
```

For non-featured projects, write concise `problem` / `role` / `outcome` from existing `details`/`highlights` (do not invent metrics that are not already in the content).

- [ ] **Step 2: Point `Projects.tsx` at the new module without changing UI yet**

Replace local `type Project` + `const projects` with:

```ts
import { projects, type Project } from "@/data/projects";
```

- [ ] **Step 3: Build**

Run: `npm run build`  
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/data/projects.ts src/components/sections/Projects.tsx
git commit -m "refactor: 프로젝트 데이터를 src/data/projects.ts로 추출"
```

---

### Task 5: Navbar + Footer for light case-study IA

**Files:**
- Modify: `src/components/layout/Navbar.tsx`
- Modify: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Update nav items and light styles**

In `Navbar.tsx`:

```ts
const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Focus", href: "#focus" },
  { label: "Contact", href: "#contact" },
];
```

Style rules:
- Header background: scrolled → `bg-background/90 backdrop-blur border-b border-border`, else transparent
- Remove blue-glow / dark-only assumptions
- Active link: `text-primary`
- Brand: name text `font-display font-bold tracking-tight` or keep small avatar + name — prefer name-first for Cool Signal

- [ ] **Step 2: Simplify Footer**

```tsx
export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-10">
      <div className="border-t border-border pt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 안지웅</p>
        <p>Frontend Developer</p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Browser check nav anchors**

Expected: light navbar, links point to `#projects`, `#focus`, `#contact` (Focus section lands in Task 6).

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/Navbar.tsx src/components/layout/Footer.tsx
git commit -m "feat: 네비/푸터를 Cool Signal 케이스 스터디 IA에 맞게 정리"
```

---

### Task 6: Hero rewrite (split intro + selected work)

**Files:**
- Modify: `src/components/sections/Hero.tsx`
- Use: `src/data/projects.ts` (`selectedWork`)

- [ ] **Step 1: Replace terminal/typewriter Hero with split layout**

Rewrite `Hero.tsx` as a client or server component (animation optional via existing `FadeUp`). Required structure:

```tsx
<section className="relative flex min-h-[90vh] items-center px-6 pt-24 pb-16">
  <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-2">
    <div className="space-y-8">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
        Frontend · Security UI
      </p>
      <h1 className="font-display text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl">
        안지웅
      </h1>
      <p className="max-w-md text-base leading-7 text-muted-foreground">
        복잡한 보안 시스템을 읽기 쉬운 UI로 만드는 프론트엔드 개발자입니다.
      </p>
      <div className="flex flex-wrap gap-3">
        {/* primary: #projects, secondary: #contact */}
      </div>
    </div>

    <div className="space-y-3">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        Selected Work
      </p>
      {/* first item: bg-secondary p-5; others: border border-border p-4 */}
      {/* title + subtitle only; link/button scroll or open projects section */}
    </div>
  </div>
</section>
```

Hard requirements:
- Delete `Terminal`, `TypingText`, `TypewriterRole`, `terminalLines`
- Delete blue blur orbs / grid pattern
- Delete stats strip (`2+`, `6+`, `14+`)
- Use DESIGN tokens via Tailwind semantic classes only (`bg-background`, `text-primary`, etc.)

- [ ] **Step 2: Browser check at 1280 and 390**

Expected:
- Name + thesis + CTAs left (stack on mobile)
- Selected work right (below on mobile)
- No terminal chrome

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Hero.tsx
git commit -m "feat: 히어로를 소개/대표작 스플릿 레이아웃으로 교체"
```

---

### Task 7: Focus section (replace About + Skills)

**Files:**
- Create: `src/components/sections/Focus.tsx`
- Delete: `src/components/sections/About.tsx`
- Delete: `src/components/sections/Skills.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create `Focus.tsx`**

```tsx
import { FadeUp } from "@/components/ui/animate";

const capabilities = [
  "React",
  "TypeScript",
  "GraphQL",
  "데이터 시각화",
  "레거시 마이그레이션",
  "엔터프라이즈 대시보드",
  "보안 솔루션 UI",
];

export default function Focus() {
  return (
    <section id="focus" className="mx-auto max-w-5xl px-6 py-24">
      <FadeUp>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-3">
          Focus
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          보안·엔터프라이즈 UI를 설계·구현합니다
        </h2>
      </FadeUp>

      <FadeUp delay={0.1}>
        <div className="mt-8 max-w-2xl space-y-4 text-muted-foreground leading-relaxed">
          <p>
            React · TypeScript 기반으로 보안 솔루션과 엔터프라이즈 대시보드를
            설계·구현해온 프론트엔드 개발자입니다.
          </p>
          <p>
            현재 (주)소프트프릭에서 취약점 진단, 접근제어, API 보안 등
            엔터프라이즈 솔루션의 프론트엔드를 전담하고 있습니다.
          </p>
        </div>
      </FadeUp>

      <FadeUp delay={0.15}>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1">포지션</dt>
            <dd className="font-medium">Frontend Developer</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1">경력</dt>
            <dd className="font-medium">2년 6개월+</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1">이메일</dt>
            <dd className="font-medium">dkswldnd10@gmail.com</dd>
          </div>
        </dl>
      </FadeUp>

      <FadeUp delay={0.2}>
        <div className="mt-8 flex flex-wrap gap-2">
          {capabilities.map((item) => (
            <span
              key={item}
              className="rounded-md border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
```

No emoji icons. Optional: small profile image — only if it does not fight the Focus hierarchy; default omit or place subtly.

- [ ] **Step 2: Wire `page.tsx` and delete old sections**

```tsx
import Hero from "@/components/sections/Hero";
import Focus from "@/components/sections/Focus";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Focus />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
```

Delete `About.tsx` and `Skills.tsx`.

- [ ] **Step 3: Build + check `#focus` anchor**

Run: `npm run build`  
Expected: PASS, no imports of About/Skills remain.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Focus.tsx src/app/page.tsx
git rm src/components/sections/About.tsx src/components/sections/Skills.tsx
git commit -m "feat: Focus 섹션으로 About/Skills 압축 대체"
```

---

### Task 8: Projects as Featured + case rows

**Files:**
- Modify: `src/components/sections/Projects.tsx`
- Use: `src/data/projects.ts`

- [ ] **Step 1: Restructure list UI; keep modal details**

Replace equal card grid with:

1. Section header: eyebrow `Work`, title `Selected Work` (`font-display`), short helper text
2. **Featured block** (`featuredProject`):
   - `bg-secondary` panel
   - title, subtitle, period
   - three lines: 문제 / 역할 / 결과 (`problem`, `role`, `outcome`)
   - `summaryTags` chips (4–6)
   - whole panel or button opens existing `Dialog` detail
3. **Other cases** (`otherProjects`):
   - stacked rows with `border-t border-border`
   - title + period + one-line subtitle/description
   - show at most 2 `highlights`
   - click opens same modal pattern

Keep `ProjectModal` detail body (details grid, full tags, github/demo) — restyle only to remove blue-glow/dark assumptions (`text-blue-400` → `text-primary`).

Do not use emoji bullets; use simple `·` or muted dash.

- [ ] **Step 2: Browser check**

Expected:
- Featured visually distinct
- Remaining projects scannable as rows
- Modal still shows full detail for each project

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Projects.tsx
git commit -m "feat: 프로젝트를 Featured + 케이스 행 레이아웃으로 재구성"
```

---

### Task 9: Contact simplify

**Files:**
- Modify: `src/components/sections/Contact.tsx`

- [ ] **Step 1: Replace three heavy cards with CTA + links**

Target structure:

```tsx
<section id="contact" className="mx-auto max-w-5xl px-6 py-24">
  <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-3">Contact</p>
  <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
    함께 이야기해요
  </h2>
  <p className="mt-4 max-w-xl text-muted-foreground">
    채용·협업 문의는 이메일로 남겨주시면 빠르게 답변드리겠습니다.
  </p>
  <div className="mt-8 flex flex-wrap gap-3">
    {/* mailto primary button */}
    {/* GitHub outline */}
    {/* tel outline or text link */}
  </div>
</section>
```

Remove emoji icons and gradient overlays.

- [ ] **Step 2: Browser check mobile/desktop**

Expected: one clear CTA cluster, no 3-card contact grid.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/Contact.tsx
git commit -m "feat: Contact를 CTA + 링크 형태로 단순화"
```

---

### Task 10: Sweep leftover dark/blue template styles + verify

**Files:**
- Modify as needed: any remaining `text-blue-300`, `text-blue-400`, glow classes in touched components
- Possibly: `src/components/ui/button.tsx` only if primary contrast is wrong under new tokens

- [ ] **Step 1: Grep and clean**

Run:

```bash
rg -n "text-blue-|bg-blue-|shadow-primary/|from-blue-|via-blue-|indigo-|Terminal|whoami|About Me|Skills" src
```

Expected: no terminal/hero leftovers; blue utility classes replaced with `text-primary` / token classes where they encode brand color.

- [ ] **Step 2: Production build**

Run: `npm run build`  
Expected: PASS

- [ ] **Step 3: Visual QA checklist (browser)**

At 390 / 768 / 1280:
- [ ] First viewport: name, thesis, CTAs, selected work — no terminal
- [ ] Focus readable, chips present, no skill-category emoji grid
- [ ] Featured case shows problem/role/outcome
- [ ] Other cases scannable; modal works
- [ ] Contact is compact
- [ ] No horizontal scroll
- [ ] Light Cool Signal palette only

- [ ] **Step 4: Final commit if cleanup remains**

```bash
git add -A
git commit -m "fix: Cool Signal 잔여 다크/블루 템플릿 스타일 정리"
```

---

## Spec Coverage Checklist

| Spec requirement | Task |
| --- | --- |
| DESIGN.md token contract | Task 1 |
| Cool Signal colors/type | Tasks 2–3 |
| Hero split intro/selected work | Task 6 |
| Focus replaces About+Skills | Task 7 |
| Featured + remaining cases | Task 8 |
| Contact short CTA | Task 9 |
| Remove terminal/glow/stats/emoji skills | Tasks 6–7, 10 |
| Modal detail retained | Tasks 4, 8 |
| Navbar Work/Focus/Contact | Task 5 |
| Mobile + desktop readable | Tasks 6–10 |

## Out of Scope (do not implement)

- Per-project routes/pages
- Dark mode toggle
- CMS
- New illustration system
