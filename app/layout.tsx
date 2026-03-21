import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMVE Academy | ServSafe® Manager Certification Training",
  description:
    "Get your ServSafe® Manager Certification with SMVE Academy. One-day classes with exam voucher included. Serving the Dallas-Fort Worth area.",
  keywords: "ServSafe, manager certification, food safety, Dallas, Texas, SMVE Academy",
  openGraph: {
    title: "SMVE Academy | ServSafe® Manager Certification",
    description: "One-day ServSafe® Manager Certification classes. Exam voucher included.",
    type: "website",
    url: "https://smveacademy.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
