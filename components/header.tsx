"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem, SiteConfig } from "@/lib/content";

export function Header({ site, navItems }: { site: SiteConfig; navItems: NavItem[] }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/92 backdrop-blur">
      <div className="container-max flex h-36 items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <Image src={site.logo} alt={`${site.brand} logo`} width={620} height={300} className="h-28 w-auto object-contain" />
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition hover:text-ink"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/contact" className="hidden py-2 text-sm md:inline-flex btn-primary">
          立即預約
        </Link>
        <button
          type="button"
          className="inline-flex items-center rounded-md border border-line px-3 py-2 text-sm text-ink transition hover:bg-soft md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label="切換導覽選單"
        >
          {isMobileMenuOpen ? "關閉" : "選單"}
        </button>
      </div>
      <div
        id="mobile-nav-menu"
        className={`overflow-hidden border-t border-line/70 bg-white transition-all duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className={`transition-transform duration-300 ease-out ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-2"}`}>
          <nav className="container-max flex flex-col gap-1 py-4">
            {navItems.map((item) => {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-ink transition hover:bg-soft"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/contact" className="mt-2 inline-flex justify-center py-2 text-sm btn-primary" onClick={closeMobileMenu}>
              立即預約
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
