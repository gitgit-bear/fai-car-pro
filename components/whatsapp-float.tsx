export function WhatsAppFloat({ whatsappNumber }: { whatsappNumber: string }) {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-black shadow-premium transition hover:brightness-110"
      aria-label="WhatsApp 查詢"
    >
      WhatsApp 查詢
    </a>
  );
}
