import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "西岸留学咨询 | 温哥华游学项目 | West Coast Consulting Inc.",
  description: "温哥华专业游学服务公司，为中国中小学生提供短期、中期和长期加拿大游学项目。真实课堂插班、精选寄宿家庭、全程中文支持。Vancouver study tour experts for Chinese K-12 students.",
  keywords: "游学,温哥华,加拿大,中小学,寄宿家庭,夏令营,West Coast Consulting",
  openGraph: {
    title: "西岸留学咨询 | 温哥华游学项目",
    description: "让孩子走进真正的加拿大课堂 - Real Canadian School Experience",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
