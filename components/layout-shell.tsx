import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { readFrontendContent } from "@/lib/content";

export async function LayoutShell({ children }: { children: React.ReactNode }) {
  const content = await readFrontendContent();

  return (
    <>
      <Header site={content.site} navItems={content.navItems} />
      <main>{children}</main>
      <Footer site={content.site} />
      <WhatsAppFloat whatsappNumber={content.site.whatsappNumber} />
    </>
  );
}
