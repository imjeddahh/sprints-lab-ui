import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SPRINTS Lab — Build weird things. Make cool stuff.",
    template: "%s · SPRINTS Lab",
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: "website",
    url: SITE.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <div className="mx-auto box-border max-w-[1200px] px-4 sm:px-8">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
