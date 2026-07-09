# Experience in About — Design Spec

Date: 2026-07-09  
Owner: 안지웅 포트폴리오  
Status: Approved for planning

## Goal

포트폴리오 About 섹션에 회사 경력을 **회사명 + 기간만** 짧게 추가한다.  
독립 Experience 섹션은 만들지 않고, 소개와 함께 스캔되게 한다.

## Decisions Locked

| Axis | Decision |
| --- | --- |
| Content depth | 회사명 + 기간만 (역할/업무 상세 없음) |
| Placement | About 섹션 내부 (소개 문단 아래) |
| Order | 최신순 |
| Standalone section | No |
| Existing “경력 2년 6개월+” meta | Experience 목록으로 대체 (제거) |

## Content

| Company | Period |
| --- | --- |
| (주)소프트프릭 | 2023.10 — Present |
| 주식회사 아이로브 | 2023.03 — 2023.07 |

Exact dates for reference (display uses month precision):

- 주식회사 아이로브: 2023-03-02 ~ 2023-07-28
- (주)소프트프릭: 2023-10-04 ~ 현재

## UI Structure (About)

1. Profile image (existing)
2. Eyebrow + heading (existing)
3. Intro paragraphs (existing; softfreak mention may stay in prose)
4. **Experience block (new)**
   - Small label: `EXPERIENCE`
   - Two rows: company (left, semibold) / period (right, muted, tabular nums)
   - Hairline divider between rows; no cards
5. Compact meta (email, position) — remove the old “경력” duration cell

## Visual Rules

- Follow existing About tokens / Cool Signal system if redesign branch is active
- No cards, no timeline dots, no role chips
- Keep density low: two rows only
- Mobile: company and period may stack if the row wraps; prefer side-by-side when space allows

## Out of Scope

- Job descriptions / bullet responsibilities
- New nav link for Experience
- Skills section changes
- Project ↔ company mapping

## Acceptance

- About shows both companies with periods in newest-first order
- No separate Experience section on the page
- “경력 2년 6개월+” meta is gone
- Desktop and mobile remain readable without layout breakage
