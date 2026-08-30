import type { Metadata } from "next";

import { CatalogControlCenter } from "@/components/catalog-control-center";

export const metadata: Metadata = { title: "商品目錄控制台" };

export default function CatalogPage() {
  return <CatalogControlCenter />;
}
