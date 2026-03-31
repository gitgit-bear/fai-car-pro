import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { readFrontendContent } from "@/lib/content";

export async function LayoutShell({ children }: { children: React.ReactNode }) {
  const content = await readFrontendContent();

  return (
    <>
      <Header site={content.site} navItems={content.navItems} />
      <main className="pb-28 md:pb-0">{children}</main>
      <Footer site={content.site} />
      <MobileCtaBar phoneLink={content.site.phoneLink} whatsappNumber={content.site.whatsappNumber} address={content.site.address} />
      <WhatsAppFloat whatsappNumber={content.site.whatsappNumber} />
    </>
  );
}
