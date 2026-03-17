import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/animate";

const skillGroups = [
  {
    category: "Language & Framework",
    color: "blue",
    icon: "⚡",
    skills: ["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Vue3"],
  },
  {
    category: "State & Data Fetching",
    color: "indigo",
    icon: "🔄",
    skills: ["Recoil", "Redux Toolkit", "React Query", "Pinia", "GraphQL", "Apollo Client", "Axios"],
  },
  {
    category: "Styling",
    color: "violet",
    icon: "🎨",
    skills: ["Styled-Components", "Emotion", "Sass", "Ant Design", "Tailwind CSS"],
  },
  {
    category: "Data Visualization",
    color: "cyan",
    icon: "📊",
    skills: ["Chart.js", "ApexCharts", "ECharts", "Nivo", "React Flow"],
  },
  {
    category: "Mobile",
    color: "sky",
    icon: "📱",
    skills: ["Ionic", "Capacitor", "Android Studio"],
  },
  {
    category: "Tools & ETC",
    color: "slate",
    icon: "🛠",
    skills: ["Git", "GitLab", "Vite", "Webpack", "Figma", "Zeplin", "xterm.js", "i18next", "Prometheus"],
  },
];

const colorMap: Record<string, { border: string; bg: string; text: string; badge: string; badgeText: string }> = {
  blue:   { border: "border-blue-500/25",   bg: "bg-blue-500/8",   text: "text-blue-300",   badge: "bg-blue-500/15 border-blue-400/25",   badgeText: "text-blue-200" },
  indigo: { border: "border-indigo-500/25", bg: "bg-indigo-500/8", text: "text-indigo-300", badge: "bg-indigo-500/15 border-indigo-400/25", badgeText: "text-indigo-200" },
  violet: { border: "border-violet-500/25", bg: "bg-violet-500/8", text: "text-violet-300", badge: "bg-violet-500/15 border-violet-400/25", badgeText: "text-violet-200" },
  cyan:   { border: "border-cyan-500/25",   bg: "bg-cyan-500/8",   text: "text-cyan-300",   badge: "bg-cyan-500/15 border-cyan-400/25",   badgeText: "text-cyan-200" },
  sky:    { border: "border-sky-500/25",    bg: "bg-sky-500/8",    text: "text-sky-300",    badge: "bg-sky-500/15 border-sky-400/25",    badgeText: "text-sky-200" },
  slate:  { border: "border-slate-500/25",  bg: "bg-slate-500/8",  text: "text-slate-300",  badge: "bg-slate-500/15 border-slate-400/25",  badgeText: "text-slate-200" },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />
      <div className="relative mx-auto max-w-5xl px-6">
        <FadeUp>
          <div className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-blue-400 mb-3">
              Skills
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">기술 스택</h2>
            <p className="mt-4 text-muted-foreground text-sm max-w-md mx-auto">
              다양한 프로젝트를 통해 쌓아온 기술들입니다
            </p>
          </div>
        </FadeUp>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const c = colorMap[group.color];
            return (
              <StaggerItem key={group.category}>
                <div className={`h-full rounded-2xl border ${c.border} ${c.bg} p-5 backdrop-blur-sm`}>
                  {/* 헤더 */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${c.border} bg-background/50 text-lg`}>
                      {group.icon}
                    </div>
                    <p className={`text-sm font-semibold ${c.text}`}>{group.category}</p>
                  </div>
                  {/* 스킬 배지 */}
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-full border ${c.badge} px-2.5 py-1 text-xs font-medium ${c.badgeText}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
