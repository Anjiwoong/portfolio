# Experience in About Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** About 섹션에 회사명 + 기간만 담은 Experience 블록을 추가하고, 기존 “경력 2년 6개월+” 메타를 제거한다.

**Architecture:** 경력 데이터는 `src/data/experience.ts`에 두고 About에서 map으로 렌더한다. 독립 섹션/네비 링크는 만들지 않는다. 소개 문단 아래, 이메일·포지션 메타 위에 hairline 리스트로 배치한다.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, 기존 `FadeUp` 애니메이션

**Spec:** `docs/superpowers/specs/2026-07-09-experience-in-about-design.md`

---

## File Map

| File | Responsibility |
| --- | --- |
| `src/data/experience.ts` | 경력 타입 + 최신순 배열 (회사명, 표시용 기간) |
| `src/components/sections/About.tsx` | Experience 블록 삽입, “경력” 메타 셀 제거 |

Verification note: 이 레포에는 테스트 러너가 없다. 각 태스크는 `npm run build`와 브라우저에서 About 섹션 확인으로 검증한다.

---

### Task 1: Experience 데이터 모듈

**Files:**
- Create: `src/data/experience.ts`

- [ ] **Step 1: Create `src/data/experience.ts`**

```ts
export type Experience = {
  company: string;
  period: string;
};

/** Newest first */
export const experiences: Experience[] = [
  {
    company: '(주)소프트프릭',
    period: '2023.10 — Present',
  },
  {
    company: '주식회사 아이로브',
    period: '2023.03 — 2023.07',
  },
];
```

- [ ] **Step 2: Confirm module resolves**

Run: `npx tsc --noEmit --pretty false 2>&1 | head -40`  
Expected: no errors referencing `src/data/experience.ts` (project may already have unrelated noise; this file must not introduce new ones)

- [ ] **Step 3: Commit**

```bash
git add src/data/experience.ts
git commit -m "$(cat <<'EOF'
feat: 경력 데이터 모듈 추가

EOF
)"
```

---

### Task 2: About에 Experience 블록 추가

**Files:**
- Modify: `src/components/sections/About.tsx`

- [ ] **Step 1: Update `About.tsx`**

Replace the full file with:

```tsx
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { FadeUp, FadeIn } from '@/components/ui/animate';
import { experiences } from '@/data/experience';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <FadeIn delay={0.1}>
          <div className="flex justify-center md:justify-start">
            <Avatar className="h-64 w-64 rounded-2xl">
              <AvatarImage
                src="/profile.jpg"
                alt="안지웅 프로필 사진"
                className="object-cover object-[10%_100%]"
              />
              <AvatarFallback className="rounded-2xl text-5xl font-bold bg-muted">
                안
              </AvatarFallback>
            </Avatar>
          </div>
        </FadeIn>

        <div className="space-y-6">
          <FadeUp delay={0}>
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
                About Me
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                소개
              </h2>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <Separator />
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                안녕하세요!{' '}
                <strong className="text-foreground">React · TypeScript</strong>{' '}
                기반으로 보안 솔루션과 엔터프라이즈 대시보드를 설계·구현해온
                프론트엔드 개발자 안지웅입니다.
              </p>
              <p>
                현재 <strong className="text-foreground">(주)소프트프릭</strong>
                에서 보안 취약점 진단, 접근제어, API 보안 등 다양한 엔터프라이즈
                솔루션의 프론트엔드 전담 개발을 맡고 있습니다.
              </p>
              <p>
                GraphQL · REST API 연동부터 실시간 데이터 시각화, 레거시 시스템
                마이그레이션까지 폭넓은 경험을 보유하고 있습니다.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.25}>
            <div className="pt-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                Experience
              </p>
              <ul className="border-t border-border">
                {experiences.map((item) => (
                  <li
                    key={item.company}
                    className="flex flex-col gap-1 border-b border-border py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="font-semibold text-foreground">
                      {item.company}
                    </span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  이메일
                </p>
                <p className="font-medium">dkswldnd10@gmail.com</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  포지션
                </p>
                <p className="font-medium">Frontend Developer</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
```

Key checks vs previous file:
- Import `experiences` from `@/data/experience`
- New Experience list between intro and meta
- Remove the “경력 / 2년 6개월+” cell
- Keep email + position only in meta grid

- [ ] **Step 2: Build**

Run: `npm run build`  
Expected: success, no TypeScript errors in About / experience

- [ ] **Step 3: Browser verify**

Run (if not already): `npm run dev`  
Open: `http://localhost:3000/#about`  
Confirm:
- Softfreak then Irobe, newest first
- Periods: `2023.10 — Present`, `2023.03 — 2023.07`
- No “2년 6개월+”
- No separate Experience page section / nav item
- Mobile (~390px): company/period stack cleanly

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/About.tsx
git commit -m "$(cat <<'EOF'
feat: About에 회사 경력(회사명+기간) 블록 추가

EOF
)"
```

---

## Spec Coverage Checklist

| Spec requirement | Task |
| --- | --- |
| Company + period only | Task 1 data shape; Task 2 rows |
| Inside About, below intro | Task 2 placement |
| Newest first | Task 1 array order |
| No standalone Experience section | Task 2 (About only) |
| Remove “경력 2년 6개월+” | Task 2 meta grid |
| No cards / timeline dots | Task 2 list + borders |
| Mobile readable | Task 2 `flex-col` → `sm:flex-row` |

## Out of Scope (do not implement)

- Job descriptions
- Nav link for Experience
- Skills / Projects changes
- Cool Signal redesign branch sync (apply same pattern later if Focus replaces About)
