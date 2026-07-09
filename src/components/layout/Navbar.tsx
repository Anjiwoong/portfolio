"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // 현재 보이는 섹션 감지
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6">

        {/* 로고: 프로필 사진 + 이름 */}
        <Link href="#" className="group flex shrink-0 items-center gap-3">
          <div className="relative h-9 w-9 overflow-hidden rounded-xl ring-2 ring-blue-500/30 transition-all duration-200 group-hover:ring-blue-400/60">
            <Image
              src="/profile.jpg"
              alt="안지웅"
              fill
              className="object-cover object-[30%_10%]"
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-none">안지웅</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 leading-none">Frontend Developer</p>
          </div>
        </Link>

        {/* 네비게이션 */}
        <ul className="flex min-w-0 items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={`relative inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? "text-blue-300 bg-blue-500/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-blue-400 sm:bottom-1" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
