import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIKE 专卖店",
  description: "NIKE 专卖店概念单页"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
