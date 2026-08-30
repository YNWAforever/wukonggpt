import type { Metadata } from "next";

import { LocaleProvider } from "@/components/locale-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Wukong Catalog Operations OS",
    template: "%s · Wukong",
  },
  description:
    "以證據為先的 Opak SHOPLINE 商品目錄營運工作台，支援可追溯的 71 欄 Bulk Update 審閱流程。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-HK">
      <body className="antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
