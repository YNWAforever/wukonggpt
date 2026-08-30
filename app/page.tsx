import type { Metadata } from "next";

import { AuthPreview } from "@/components/auth-preview";

export const metadata: Metadata = {
  title: "登入工作區",
  description: "登入 Wukong Evidence-first Ecommerce Catalog Operations OS，或開啟匿名示範工作區。",
};

export default function HomePage() {
  return <AuthPreview mode="signin" frontPage />;
}
