
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const isPhotography = pathname === "/photography";

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[rgba(13,13,11,0.82)] backdrop-blur-xl">
      <nav className="container grid h-16 grid-cols-[1fr_auto_1fr] items-center text-sm">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-7 w-7" />
          <span className="text-sm font-medium tracking-tight">
            João Francisco Reis
          </span>
        </Link>

        <Link href="/photography">
          Photography
        </Link>

        <div className="hidden justify-end gap-6 text-(--muted) sm:flex">
          {!isPhotography && (
            <>
              <a href="#work">Work</a>
              <a href="#about">About</a>
            </>
          )}

          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}
