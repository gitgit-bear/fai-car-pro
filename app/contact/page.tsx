import { LayoutShell } from "@/components/layout-shell";
import { SectionTitle } from "@/components/section-title";
import { readFrontendContent } from "@/lib/content";

export default async function ContactPage() {
  const { site } = await readFrontendContent();

  return (
    <LayoutShell>
      <section className="section-space">
        <div className="container-max grid gap-8 lg:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Booking"
              title="預約聯絡"
              subtitle="可透過 WhatsApp、電話或表單預約。提交後會有專人跟進並提供建議。"
            />
            <div className="mt-6 space-y-3 text-sm text-muted">
              <p>地址：{site.address}</p>
              <p>營業時間：{site.hours}</p>
              <p>電話：{site.phone}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`https://wa.me/${site.whatsappNumber}`} className="btn-primary">
                WhatsApp 查詢
              </a>
              <a href={`tel:${site.phoneLink}`} className="btn-secondary">
                立即致電
              </a>
            </div>
          </div>

          <form className="card-premium grid gap-4 p-6">
            <label className="grid gap-2 text-sm">
              姓名
              <input className="rounded-lg border border-line bg-panelSoft px-3 py-2" placeholder="請輸入姓名" />
            </label>
            <label className="grid gap-2 text-sm">
              聯絡電話
              <input className="rounded-lg border border-line bg-panelSoft px-3 py-2" placeholder="請輸入電話" />
            </label>
            <label className="grid gap-2 text-sm">
              車型及需求
              <textarea
                className="min-h-28 rounded-lg border border-line bg-panelSoft px-3 py-2"
                placeholder="例如：Tesla Model 3，想做鍍膜 + 車廂深層清潔"
              />
            </label>
            <button type="submit" className="btn-primary">
              提交預約
            </button>
          </form>
        </div>
      </section>
    </LayoutShell>
  );
}
