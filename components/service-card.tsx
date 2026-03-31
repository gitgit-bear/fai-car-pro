type ServiceCardProps = {
  name: string;
  summary: string;
  target: string;
  includes: string[];
  duration: string;
  price: string;
};

export function ServiceCard({ name, summary, target, includes, duration, price }: ServiceCardProps) {
  return (
    <article className="card-premium p-6 transition hover:-translate-y-1 hover:border-brand">
      <p className="text-xs uppercase tracking-[0.16em] text-brand">專業服務</p>
      <h3 className="mt-2 text-xl font-semibold text-ink">{name}</h3>
      <p className="mt-2 text-sm text-muted">{summary}</p>
      <p className="mt-4 text-sm text-muted">適合對象：{target}</p>
      <ul className="mt-4 space-y-2 text-sm text-ink">
        {includes.map((item) => (
          <li key={item}>- {item}</li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <div>
          <p className="text-xs text-muted">預計時間：{duration}</p>
          <p className="text-lg font-semibold text-brand">{price}</p>
        </div>
        <a href="/contact" className="btn-secondary py-2 text-sm">
          立即預約
        </a>
      </div>
    </article>
  );
}
