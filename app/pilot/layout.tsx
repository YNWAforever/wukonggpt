import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wukong SHOPLINE 商品目錄試點",
  description: "以證據為先、人工控制的 Opak SHOPLINE Bulk Update 商品內容補全試點。",
};

export default function PilotLayout({ children }: { children: React.ReactNode }) {
  return children;
}
