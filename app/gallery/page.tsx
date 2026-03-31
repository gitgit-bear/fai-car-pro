import Image from "next/image";
import { LayoutShell } from "@/components/layout-shell";
import { SectionTitle } from "@/components/section-title";
import { readFrontendContent } from "@/lib/content";

export default async function GalleryPage() {
  const { gallery } = await readFrontendContent();

  return (
    <LayoutShell>
      <section className="section-space">
        <div className="container-max">
          <SectionTitle
            eyebrow="Results Gallery"
            title="真實施工成果，聚焦漆面細節與整體觀感"
            subtitle="可按車型類別查看案例，快速了解效果落差。"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {gallery.map((item, i) => (
              <article key={`${item.category}-${i}`} className="card-premium overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.category} 汽車美容案例`}
                  width={900}
                  height={650}
                  className="h-72 w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-sm font-semibold">{item.category}</p>
                  <p className="text-sm text-muted">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </LayoutShell>
  );
}
