import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StageSelector from "@/components/StageSelector";

export const metadata: Metadata = {
  title: "于都家装网 - 于都县最权威的家装信息整合平台",
  description: "于都家装网整合本地装修百科、灵感案例、材料价格、服务商档案，让装修更透明。涵盖于都县200+建材品类价格、50+认证服务商、100+本地实景案例。",
  keywords: "于都装修,于都家装,于都建材,于都装修公司,装修预算,装修百科",
  openGraph: {
    title: "于都家装网 - 于都县最权威的家装信息整合平台",
    description: "整合本地装修百科、灵感案例、材料价格、服务商档案",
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
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StageSelector />
      </body>
    </html>
  );
}
