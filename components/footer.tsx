import Image from "next/image";
import type { SiteConfig } from "@/lib/content";

export function Footer({ site }: { site: SiteConfig }) {
  return (
    <footer className="border-t border-line">
      <div className="container-max grid gap-4 py-10 md:grid-cols-2">
        <div>
          <Image src={site.logo} alt={`${site.brand} logo`} width={620} height={300} className="h-28 w-auto object-contain" />
          <p className="mt-2 text-sm text-muted">專業汽車美容與鍍膜服務，為香港車主提供高端護理體驗。</p>
        </div>
        <div className="text-sm text-muted md:text-right">
          <p>{site.address}</p>
          <p>{site.hours}</p>
          <p>{site.phone}</p>
        </div>
      </div>
    </footer>
  );
}
