import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PriceWatch – Competitor Pricing Alerts",
  description: "Get instant alerts when competitors change their pricing. Monitor competitor websites, track pricing history, and stay ahead of the market."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e86f4716-2ebd-4ab7-a213-f0fcf431b55d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
