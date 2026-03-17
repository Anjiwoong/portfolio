import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-10">
      <Separator className="mb-8" />
      <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© 2026 안지웅. All rights reserved.</p>
        <p>Built with Next.js · TypeScript · Tailwind · shadcn/ui</p>
      </div>
    </footer>
  );
}
