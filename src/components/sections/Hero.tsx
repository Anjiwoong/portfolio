'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';

const terminalLines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'output', text: '안지웅 · Frontend Developer' },
  { type: 'cmd', text: 'cat interests.txt' },
  { type: 'output', text: 'React, TypeScript, GraphQL' },
  { type: 'output', text: '보안 솔루션, 데이터 시각화' },
  { type: 'cmd', text: 'echo $STATUS' },
  {
    type: 'output',
    text: '✔  Available for new opportunities',
    color: 'text-emerald-400',
  },
];

function TypingText({ text, onDone }: { text: string; onDone: () => void }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(iv);
        onDone();
      }
    }, 38);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && (
        <span className="inline-block w-[7px] h-[14px] bg-blue-400 animate-pulse align-middle ml-0.5" />
      )}
    </span>
  );
}

function TypewriterRole() {
  const text = 'Frontend Developer';
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(iv);
        setDone(true);
      }
    }, 60);
    return () => clearInterval(iv);
  }, []);

  return (
    <span className="text-blue-300">
      {displayed}
      <span
        className={`inline-block w-[2px] h-5 bg-blue-400 ml-0.5 align-middle ${
          done ? 'animate-pulse' : ''
        }`}
      />
    </span>
  );
}

function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    if (visibleCount >= terminalLines.length) {
      setTypingDone(true);
      return;
    }
    const line = terminalLines[visibleCount];
    if (line.type === 'output') {
      const t = setTimeout(() => setVisibleCount((c) => c + 1), 180);
      return () => clearTimeout(t);
    }
  }, [visibleCount]);

  return (
    <div className="rounded-2xl border border-white/8 bg-[#0d1117] overflow-hidden shadow-2xl shadow-black/50 w-full">
      {/* 상단 바 */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#161b22]">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
        <span className="h-3 w-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-xs text-white/30 font-mono">
          zsh ~ portfolio
        </span>
      </div>

      {/* 내용 */}
      <div className="p-5 font-mono text-sm space-y-1.5 min-h-[220px]">
        {terminalLines.slice(0, visibleCount + 1).map((line, i) => {
          const isCurrentCmd = line.type === 'cmd' && i === visibleCount;
          return (
            <div key={i} className="leading-6">
              {line.type === 'cmd' ? (
                <span className="flex items-center gap-2">
                  <span className="text-blue-400 select-none">❯</span>
                  {isCurrentCmd ? (
                    <TypingText
                      text={line.text}
                      onDone={() => setVisibleCount((c) => c + 1)}
                    />
                  ) : (
                    <span className="text-foreground">{line.text}</span>
                  )}
                </span>
              ) : (
                <span
                  className={`pl-5 ${line.color ?? 'text-muted-foreground'}`}
                >
                  {line.text}
                </span>
              )}
            </div>
          );
        })}
        {typingDone && (
          <span className="flex items-center gap-2">
            <span className="text-blue-400 select-none">❯</span>
            <span className="inline-block w-[7px] h-[14px] bg-blue-400 animate-pulse align-middle" />
          </span>
        )}
      </div>
    </div>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const, delay },
});

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6">
      {/* 배경 글로우 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[700px] w-[700px] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-indigo-700/10 blur-[120px]" />
        <div className="absolute top-1/3 -left-20 h-[350px] w-[350px] rounded-full bg-blue-400/8 blur-[100px]" />
      </div>
      {/* 그리드 패턴 */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,179,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,179,237,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* 좌측: 텍스트 */}
          <div className="space-y-10">
            {/* 이름 블록 */}
            <div className="space-y-3">
              <motion.p
                {...fadeUp(0)}
                className="font-mono text-sm text-blue-400 tracking-widest"
              >
                $ hello world
              </motion.p>

              <motion.h1
                {...fadeUp(0.1)}
                className="text-7xl font-extrabold tracking-tight sm:text-8xl"
              >
                <span className="bg-gradient-to-br from-white via-blue-100 to-blue-400 bg-clip-text text-transparent">
                  안지웅
                </span>
              </motion.h1>

              {/* 역할 타이핑 */}
              <motion.div
                {...fadeUp(0.2)}
                className="flex items-center gap-2 h-8"
              >
                <span className="font-mono text-muted-foreground/40 text-sm select-none">
                  const role =
                </span>
                <span className="font-mono text-sm font-semibold">
                  "<TypewriterRole />"
                </span>
              </motion.div>
            </div>

            {/* 한 줄 소개 */}
            <motion.p
              {...fadeUp(0.3)}
              className="text-base text-muted-foreground leading-7 max-w-sm border-l-2 border-blue-500/40 pl-4"
            >
              보안 솔루션·엔터프라이즈 대시보드를 설계·구현해온 프론트엔드
              개발자입니다.
            </motion.p>

            {/* 스탯 */}
            <motion.div
              {...fadeUp(0.4)}
              className="flex items-center gap-0 divide-x divide-border/50"
            >
              {[
                { value: '3년+', label: '경력' },
                { value: '6+', label: '프로젝트' },
                { value: '14+', label: '컴포넌트' },
              ].map((stat) => (
                <div key={stat.label} className="px-6 first:pl-0">
                  <p className="text-3xl font-bold text-blue-300 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3">
              <Button
                render={<Link href="#projects" />}
                nativeButton={false}
                size="lg"
                className="px-8 shadow-lg shadow-primary/20"
              >
                프로젝트 보기
              </Button>
              <Button
                render={<Link href="#contact" />}
                nativeButton={false}
                variant="outline"
                size="lg"
                className="px-8"
              >
                연락하기
              </Button>
            </motion.div>
          </div>

          {/* 우측: 터미널 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.5,
            }}
            className="hidden lg:block"
          >
            <Terminal />
          </motion.div>
        </div>

        {/* 스크롤 힌트 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground/40 tracking-widest uppercase">
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="h-10 w-px bg-gradient-to-b from-blue-400/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
