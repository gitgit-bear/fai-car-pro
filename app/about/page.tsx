import { LayoutShell } from "@/components/layout-shell";
import { SectionTitle } from "@/components/section-title";
import { readFrontendContent } from "@/lib/content";

export default async function AboutPage() {
  const { site } = await readFrontendContent();

  return (
    <LayoutShell>
      <section className="section-space">
        <div className="container-max">
          <SectionTitle
            eyebrow="About"
            title="專業、誠信、細節控，是我們的品牌核心"
            subtitle={`${site.brand} 專注專業汽車美容｜鍍膜｜拋光修復，由資深技師團隊以高規工序與穩定交付建立長期口碑。`}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "品牌理念：用可量化工序打造可持續效果。",
              "技術與用料：按車況選擇對應級別產品，不追求一次性噱頭。",
              "團隊經驗：多年處理黑色漆面、豪華車及高里數車輛。"
            ].map((item) => (
              <article key={item} className="card-premium p-6 text-sm text-muted">
                {item}
              </article>
            ))}
          </div>
        </div>
      </section>
    </LayoutShell>
  );
}
