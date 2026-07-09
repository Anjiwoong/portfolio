import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/animate";

const EMAIL = "dkswldnd10@gmail.com";
const MAILTO_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("채용 문의")}`;
const GMAIL_COMPOSE_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent("채용 문의")}`;

const contactItems = [
  {
    icon: "✉",
    label: "Email",
    value: EMAIL,
    href: MAILTO_HREF,
    external: false,
    desc: "이메일로 연락주시면 빠르게 답변드리겠습니다.",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "010-7756-9235",
    href: "tel:010-7756-9235",
    external: false,
    desc: "전화 연락도 언제든지 환영합니다.",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/Anjiwoong",
    href: "https://github.com/Anjiwoong",
    external: true,
    desc: "개인 프로젝트와 코드를 확인하실 수 있습니다.",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />
      <div className="relative mx-auto max-w-5xl px-6">

        <FadeUp>
          <div className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-blue-400 mb-3">
              Contact
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">채용 문의</h2>
            <p className="mt-4 text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
              현재 <span className="text-foreground font-medium">적극적으로 이직을 준비 중</span>입니다.
              <br />
              포지션이나 채용 관련 문의는 언제든지 환영합니다.
            </p>
          </div>
        </FadeUp>

        <StaggerContainer className="grid gap-4 sm:grid-cols-3 mb-12">
          {contactItems.map((item) => (
            <StaggerItem key={item.label}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col gap-3 rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-300 h-full"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/50 bg-muted/50 text-lg group-hover:border-blue-500/30 transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-xs text-muted-foreground/50 group-hover:text-blue-400 transition-colors font-mono">
                    →
                  </span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-blue-300 transition-colors break-all">
                    {item.value}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-auto">{item.desc}</p>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp delay={0.3}>
          <div className="rounded-2xl border border-blue-500/15 bg-blue-950/20 p-8 text-center space-y-4">
            <p className="text-sm text-muted-foreground leading-7">
              <span className="text-foreground font-semibold">React · TypeScript</span> 기반의 프론트엔드 포지션을 찾고 있습니다.
              <br />
              이력서나 포트폴리오가 필요하시면 이메일로 요청해 주세요.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button
                render={
                  <a
                    href={GMAIL_COMPOSE_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                size="lg"
                className="px-8 shadow-lg shadow-primary/20"
              >
                이메일 보내기
              </Button>
              <Button
                render={
                  <a
                    href="https://github.com/Anjiwoong"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                variant="outline"
                size="lg"
                className="px-8"
              >
                GitHub 보기
              </Button>
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
