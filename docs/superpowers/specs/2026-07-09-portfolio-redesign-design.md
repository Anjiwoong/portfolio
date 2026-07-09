# Portfolio Redesign Design Spec

Date: 2026-07-09  
Owner: 안지웅 포트폴리오  
Status: Approved for planning

## Goal

채용 담당자와 동료 개발자 모두를 설득하는 포트폴리오로 리디자인한다.  
현재 다크/블루/터미널 중심 UI는 정보가 분산되어 눈에 잘 들어오지 않으므로, **케이스 스터디 중심**으로 재구성하고 **Cool Signal** 비주얼 시스템을 적용한다.

## Decisions Locked

| Axis | Decision |
| --- | --- |
| Primary audience | 채용 + 개발자 둘 다 |
| Information architecture | Case-study driven one-pager |
| Visual system | Cool Signal |
| Typography | Syne + IBM Plex Sans + JetBrains Mono (labels only) |
| Hero | Split: intro left / selected work right |
| Projects | Featured case + remaining cases |
| Removed | Terminal hero, blue glow, stat strip, emoji icons, cream/serif editorial look, standalone Skills section |

## Page Structure

1. **Navbar**
   - Links: Work, About(or Focus), Contact
   - Brand mark: name or compact logo; keep profile avatar optional/small
2. **Hero**
   - Left: name (Syne), one-sentence thesis, primary/secondary CTA
   - Right: selected work list (2–3 items), first item visually emphasized
3. **Focus** (replaces long About + Skills)
   - 2–3 sentence intro
   - Role / experience / email as compact meta
   - Capability chips (5–7): e.g. React, TypeScript, GraphQL, 데이터 시각화, 레거시 마이그레이션
4. **Case Studies** (page center)
   - Featured case first
   - Remaining cases in a scannable stack/grid
   - Detail remains available via modal (existing content can be reused)
5. **Contact**
   - Short CTA + email / GitHub / phone links
   - Avoid three heavy contact cards
6. **Footer**
   - Minimal copyright / name

## Visual System: Cool Signal

### Color

| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#F4F6F8` | Page background |
| `--surface` | `#FFFFFF` | Panels / modal |
| `--surface-muted` | `#EEF2F6` | Featured block |
| `--text` | `#101828` | Primary text |
| `--text-muted` | `#475467` | Body / secondary |
| `--text-subtle` | `#667085` | Meta labels |
| `--border` | `#D0D5DD` | Dividers / outlines |
| `--accent` | `#2563EB` | CTA, links, featured label |
| `--accent-foreground` | `#FFFFFF` | Text on accent |

No cream palette. No navy dark theme as default. No purple gradients.

### Typography

| Role | Family | Notes |
| --- | --- | --- |
| Display / section heads | Syne | Name, major headings; tight tracking |
| Body / UI | IBM Plex Sans | Paragraphs, nav, buttons |
| Utility labels | JetBrains Mono | Small eyebrows only (`Frontend · Security UI`) |

Korean readability takes priority over decorative type. Avoid serif display faces.

### Layout & Components

- Max content width ~1120px; generous section padding
- Cards minimized; prefer list rows, hairline dividers, muted featured surface
- Featured project uses `--surface-muted`, not a heavy shadow card
- Badges/chips: outline or soft fill, limited count
- Buttons: solid accent primary, outline secondary
- Modal keeps detail density but inherits Cool Signal tokens

### Motion

- Subtle fade/slide-up on section enter
- Hover: border/color shift, no glow
- Remove typewriter terminal animation
- Respect `prefers-reduced-motion`

## Case Study Content Rules

### Featured case (default: F-Avata CCE)

Show:
- Title + one-line summary
- **Problem → Role → Outcome** (3 lines)
- 4–6 core stack tags
- CTA: open detail modal

### Remaining cases

Show:
- Title + one-line summary + period
- 1–2 highlights max
- Open detail modal for full content

### Focus block copy intent

Keep existing facts (Softfreak, security/enterprise dashboards, React/TS), but compress into a short thesis rather than multi-paragraph About + skill-group grid.

## Out of Scope

- New project case pages/routes (keep modal for v1)
- CMS / content pipeline changes
- Dark-mode toggle (light Cool Signal is default)
- Photography/illustration system beyond existing profile image

## Success Criteria

- First viewport communicates name, role thesis, and selected work without terminal chrome
- Projects are scannable as cases, not dense equal cards
- Visual system feels modern (Cool Signal), not cream-serif editorial or blue-glow dark template
- Existing project detail content remains accessible
- Desktop and mobile both remain readable with clear hierarchy

## Implementation Notes (for planning)

Likely touch points:
- `src/app/layout.tsx` (fonts, theme class)
- `src/app/globals.css` (token rewrite)
- `src/app/page.tsx` (section composition)
- `src/components/sections/*` (Hero, About→Focus, Skills removal/merge, Projects, Contact)
- `src/components/layout/Navbar.tsx`, `Footer.tsx`

Create `DESIGN.md` token contract during implementation before styling components.
