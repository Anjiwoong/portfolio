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
