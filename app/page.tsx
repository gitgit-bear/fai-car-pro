import Image from "next/image";
import { LayoutShell } from "@/components/layout-shell";
import { SectionTitle } from "@/components/section-title";
import { ServiceCard } from "@/components/service-card";
import { readFrontendContent } from "@/lib/content";

export default async function HomePage() {
  const { faqs, highlights, services, site } = await readFrontendContent();

  return (
    <LayoutShell>
      <section className="section-space">
        <div className="container-max grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-5 rounded-full border border-brand/35 bg-white/65 px-6 py-4 shadow-[0_10px_30px_rgba(16,19,23,0.08)] backdrop-blur-md">
              <Image
                src={site.logo}
                alt={`${site.brand} 品牌徽章`}
                width={620}
                height={300}
                className="h-28 w-auto object-contain"
              />
              <span className="bg-gradient-to-r from-ink to-brand bg-clip-text text-xs font-semibold uppercase tracking-[0.18em] text-transparent">
                {site.brand}
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand">專業汽車美容｜鍍膜｜拋光修復</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
              專業汽車美容
              <span className="text-brand">｜鍍膜｜拋光修復</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              以專業工序、透明報價與高規用料，提供真正可見、可維持的汽車美容效果，令你每次出車都更自信。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/contact" className="btn-primary">
                立即預約
              </a>
              <a href={`https://wa.me/${site.whatsappNumber}`} className="btn-secondary">
                WhatsApp 查詢
              </a>
              <a href="/services-pricing" className="btn-secondary">
                查看服務套餐
              </a>
            </div>
          </div>
          <div className="card-premium overflow-hidden">
            <Image
              src={site.heroImage}
              alt="高端汽車美容鍍膜效果展示"
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-space border-y border-line">
        <div className="container-max grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article key={item.title} className="card-premium p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-max">
          <SectionTitle
            eyebrow="熱門服務"
            title="針對香港車主習慣而設的高轉換服務組合"
            subtitle="每項服務都清楚列明內容、時間與價格，方便你快速比較及預約。"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.name} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-line">
        <div className="container-max">
          <SectionTitle
            eyebrow="Before / After"
            title="施工前後差異清晰可見"
            subtitle="由日常代步車到高性能車，都以一致工序標準處理。"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card-premium overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=80"
                alt="汽車美容前狀態"
                width={900}
                height={650}
                className="h-72 w-full object-cover"
              />
              <p className="p-4 text-sm text-muted">施工前：漆面氧化、光澤不足、細紋明顯</p>
            </div>
            <div className="card-premium overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80"
                alt="汽車美容後狀態"
                width={900}
                height={650}
                className="h-72 w-full object-cover"
              />
              <p className="p-4 text-sm text-muted">施工後：鏡面反射更清晰，整體觀感更高級</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-max">
          <SectionTitle eyebrow="服務流程" title="5 步交付標準，確保效果穩定" />
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {["檢查", "清潔", "拋光", "鍍膜", "完工驗收"].map((step, idx) => (
              <li key={step} className="card-premium p-5 text-center">
                <p className="text-xs uppercase tracking-widest text-brand">Step {idx + 1}</p>
                <p className="mt-2 font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space border-y border-line">
        <div className="container-max">
          <SectionTitle eyebrow="客戶評價" title="車主選擇我們，因為結果同服務都可靠" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "「報價清晰，施工前後講解好詳細，結果比預期更好。」",
              "「黑色車最怕花痕，做完拋光鍍膜後質感提升好多。」",
              "「WhatsApp 預約快，準時交車，整個流程非常專業。」"
            ].map((quote) => (
              <blockquote key={quote} className="card-premium p-6 text-sm text-muted">
                {quote}
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-max">
          <SectionTitle eyebrow="FAQ" title="常見問題" />
          <div className="mt-8 space-y-4">
            {faqs.map((item) => (
              <article key={item.q} className="card-premium p-6">
                <h3 className="font-semibold">{item.q}</h3>
                <p className="mt-2 text-sm text-muted">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-t border-line">
        <div className="container-max card-premium p-8 text-center md:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-brand">立即行動</p>
          <h2 className="mt-3 text-3xl font-semibold">而家預約，為愛車安排專業級護理</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            唔確定揀邊個方案？即時 WhatsApp 傳車型同需求，我哋會提供最合適建議與透明報價。
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="/contact" className="btn-primary">
              立即預約
            </a>
            <a href={`https://wa.me/${site.whatsappNumber}`} className="btn-secondary">
              WhatsApp 查詢
            </a>
          </div>
        </div>
      </section>
    </LayoutShell>
  );
}
