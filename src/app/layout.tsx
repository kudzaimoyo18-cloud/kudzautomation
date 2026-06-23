import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "kudz.automation — AI Systems That Run Your Business",
  description:
    "We build AI agents, workflow automations, and lead generation systems so founders can scale without hiring. Book a free discovery call.",
  keywords: [
    "AI automation",
    "AI agents",
    "workflow automation",
    "lead generation",
    "chatbots",
    "n8n",
    "business automation",
  ],
  openGraph: {
    title: "kudz.automation — AI Systems That Run Your Business",
    description:
      "Automations. Agents. Infrastructure. Scale your business without hiring.",
    url: "https://kudzautomation.xyz",
    siteName: "kudz.automation",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "kudz.automation",
    description:
      "We build AI systems that run your business. Automations, agents, infrastructure.",
  },
  metadataBase: new URL("https://kudzautomation.xyz"),
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
