import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://serendale-landing.vercel.app"),
  title: "Serendale — Ship Trusted AI Products Faster",
  description:
    "Serendale helps product teams launch secure, explainable AI workflows with enterprise-grade observability and control.",
  openGraph: {
    title: "Serendale — Ship Trusted AI Products Faster",
    description:
      "Build, govern, and scale AI experiences with confidence using Serendale's secure orchestration platform.",
    url: "https://serendale-landing.vercel.app",
    siteName: "Serendale",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Serendale — Ship Trusted AI Products Faster",
    description:
      "Build, govern, and scale AI experiences with confidence using Serendale's secure orchestration platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#030303] font-sans text-white antialiased">{children}</body>
    </html>
  );
}
