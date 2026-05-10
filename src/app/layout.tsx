import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const thamanyaSans = localFont({
  src: [
    { path: "./fonts/thamanya/thmanyahsans-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/thamanya/thmanyahsans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/thamanya/thmanyahsans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/thamanya/thmanyahsans-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/thamanya/thmanyahsans-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-thamanya-sans",
});

const thamanyaDisplay = localFont({
  src: [
    { path: "./fonts/thamanya/thmanyahserifdisplay-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/thamanya/thmanyahserifdisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/thamanya/thmanyahserifdisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/thamanya/thmanyahserifdisplay-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/thamanya/thmanyahserifdisplay-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-thamanya-display",
});

export const metadata: Metadata = {
  title: "Afrah Alharbi | My Trip",
  description: "Personal profile of Afrah Alharbi, Co-founder & CTO @ My Trip. Innovating the future of travel through technology.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${thamanyaSans.variable} ${thamanyaDisplay.variable}`}>
      <body className="font-sans">
        <div className="bg-ambient"></div>
        {children}
      </body>
    </html>
  );
}

