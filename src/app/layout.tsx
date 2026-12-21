import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arushdeep.dev"),
  title: {
    default: "Arushdeep Singh — AI Engineer",
    template: "%s · Arushdeep Singh",
  },
  description:
    "Sydney-based AI engineer, Computing Science student at UTS, AI Developer at ASIC, AI Engineering Intern at Bower Labs, and creator of AfterStrike (side project).",
  openGraph: {
    type: "website",
    locale: "en_AU",
    title: "Arushdeep Singh — AI Engineer",
    description:
      "Production AI, cloud and machine learning systems — and the problems where the hard part is working out the right question.",
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${instrumentSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#f8f7f3] text-[#14151a]">
        {children}
      </body>
    </html>
  );
}
