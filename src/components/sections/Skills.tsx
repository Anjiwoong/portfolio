import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/animate";

const skillGroups = [
  {
    category: "Core",
    description: "주력으로 다루는 스택",
    color: "blue",
    skills: [
      "React",
      "TypeScript",
      "GraphQL (Apollo)",
      "React Query",
      "Recoil",
      "Styled-Components",
      "Ant Design",
      "Vite",
    ],
  },
  {
    category: "Used",
    description: "프로젝트에서 활용한 스택",
    color: "slate",
    skills: [
      "Vue 3",
      "Next.js",
      "Pinia",
      "Redux Toolkit",
      "Ionic / Capacitor",
      "React Flow",
      "xterm.js",
      "i18next",
      "Prometheus",
      "Sass",
      "Emotion",
    ],
  },
];

const colorMap: Record<
  string,
  { border: string; bg: string; text: string; badge: string; badgeText: string }
> = {
  blue: {
    border: "border-blue-500/25",
    bg: "bg-blue-500/8",
    text: "text-blue-300",
    badge: "bg-blue-500/15 border-blue-400/25",
    badgeText: "text-blue-200",
  },
  slate: {
    border: "border-slate-500/25",
    bg: "bg-slate-500/8",
    text: "text-slate-300",
    badge: "bg-slate-500/15 border-slate-400/25",
    badgeText: "text-slate-200",
  },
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
              주력 스택과 프로젝트에서 활용한 기술을 구분해 정리했습니다
            </p>
          </div>
        </FadeUp>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const c = colorMap[group.color];
            return (
              <StaggerItem key={group.category}>
                <div
                  className={`h-full rounded-2xl border ${c.border} ${c.bg} p-6 backdrop-blur-sm`}
                >
                  <div className="mb-5">
                    <p className={`text-sm font-semibold ${c.text}`}>{group.category}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{group.description}</p>
                  </div>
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
