import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GoLokal | The Automated Customer Acquisition Engine for Indian Salons & Wellness",
  description: "Transform your neighborhood salon or spa into a high-ranking, direct-booking local brand in 3 minutes. Zero aggregator commissions, automated local SEO & WhatsApp review flywheels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
