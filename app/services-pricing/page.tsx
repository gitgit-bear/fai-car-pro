import { LayoutShell } from "@/components/layout-shell";
import { SectionTitle } from "@/components/section-title";
import { ServiceCard } from "@/components/service-card";
import { readFrontendContent } from "@/lib/content";

const packages = [
  {
    name: "Basic",
    price: "HK$1,680",
    for: "每月基礎保養",
    features: ["Premium 手工洗車", "基礎漆面保護", "車廂吸塵清潔", "45 日內回訪建議"]
  },
  {
    name: "Premium",
    price: "HK$4,980",
    for: "高頻用車車主",
    features: ["多段拋光修飾", "6-12 個月保護層", "玻璃去油膜處理", "專屬保養建議"]
  },
  {
    name: "Ultimate",
    price: "HK$9,880",
    for: "追求長效質感",
    features: ["陶瓷鍍膜方案", "車廂深層清潔", "輪圈膠邊護理", "優先預約與季度檢查"]
  }
];

export default async function ServicePricingPage() {
  const { services } = await readFrontendContent();

  return (
    <LayoutShell>
      <section className="section-space border-b border-line">
        <div className="container-max">
          <SectionTitle
            eyebrow="Service & Pricing"
            title="專業汽車美容｜鍍膜｜拋光修復服務與透明價格"
            subtitle="以可比較、可理解、可即時預約為核心設計，協助你快速選擇最合適方案。"
          />
        </div>
      </section>

      <section className="section-space">
        <div className="container-max grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.name} {...service} />
          ))}
        </div>
      </section>

      <section className="section-space border-y border-line">
        <div className="container-max">
          <SectionTitle
            eyebrow="套餐比較"
            title="Basic / Premium / Ultimate 套餐一覽"
            subtitle="適合不同預算與車況需求，施工前會再次確認服務內容與報價。"
            center
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {packages.map((pkg) => (
              <article key={pkg.name} className="card-premium p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-brand">{pkg.name}</p>
                <h3 className="mt-2 text-3xl font-semibold">{pkg.price}</h3>
                <p className="mt-2 text-sm text-muted">{pkg.for}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {pkg.features.map((feature) => (
                    <li key={feature}>- {feature}</li>
                  ))}
                </ul>
                <a href="/contact" className="btn-primary mt-6 w-full">
                  選擇 {pkg.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-max card-premium p-8 text-center md:p-12">
          <h2 className="text-3xl font-semibold">唔肯定邊個套餐最適合？</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            傳送車型、年份同目前車況，我哋 1 對 1 建議最有性價比嘅方案，避免過度消費。
          </p>
          <a href="/contact" className="btn-primary mt-6">
            立即獲取建議
          </a>
        </div>
      </section>
    </LayoutShell>
  );
}
