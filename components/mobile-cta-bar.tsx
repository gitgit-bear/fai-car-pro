import Link from "next/link";

export function MobileCtaBar({
  phoneLink,
  whatsappNumber,
  address
}: {
  phoneLink: string;
  whatsappNumber: string;
  address: string;
}) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="mx-auto grid w-full max-w-2xl grid-cols-3 gap-2">
        <Link href={`tel:${phoneLink}`} className="inline-flex items-center justify-center rounded-md border border-line px-2 py-3 text-xs font-semibold text-ink">
          立即致電
        </Link>
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-2 py-3 text-xs font-semibold text-black"
          aria-label="WhatsApp 查詢"
        >
          WhatsApp
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-md border border-line bg-soft px-2 py-3 text-xs font-semibold text-ink"
          aria-label="路線導航"
        >
          路線導航
        </a>
      </div>
    </div>
  );
}
