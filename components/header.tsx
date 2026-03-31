import Image from "next/image";
import Link from "next/link";
import type { NavItem, SiteConfig } from "@/lib/content";

export function Header({ site, navItems }: { site: SiteConfig; navItems: NavItem[] }) {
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
        <Link href="/contact" className="btn-primary py-2 text-sm">
          立即預約
        </Link>
      </div>
    </header>
  );
}
