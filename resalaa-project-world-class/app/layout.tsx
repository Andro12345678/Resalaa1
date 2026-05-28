/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://resalaa-courses.vercel.app"),
  title: {
    default: "دروس تقوية مصر الجديدة | جمعية رسالة للأعمال الخيرية",
    template: "%s | دروس تقوية مصر الجديدة"
  },
  description:
    "تجربة تطوعية تعليمية تابعة لجمعية رسالة للأعمال الخيرية - فرع مصر الجديدة، تجمع بين التعليم والمسؤولية والعمل الجماعي وصناعة أثر حقيقي في حياة الطلاب.",
  keywords: ["دروس تقوية مصر الجديدة", "جمعية رسالة", "Resala", "تطوع", "تعليم", "دروس تقوية", "مصر الجديدة"],
  openGraph: {
    title: "دروس تقوية مصر الجديدة | جمعية رسالة للأعمال الخيرية",
    description: "تجربة تطوعية تعليمية إنسانية ومنظمة، هدفها دعم الطلاب وبناء مساحة حقيقية للتعلم والمسؤولية والعمل الجماعي.",
    type: "website",
    locale: "ar_EG",
    images: ["/assets/resalaa-new-logo.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "دروس تقوية مصر الجديدة | جمعية رسالة للأعمال الخيرية",
    description: "شارك في تجربة تعليمية تطوعية لها أثر حقيقي في حياة الطلاب."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
