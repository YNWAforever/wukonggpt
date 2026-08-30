import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminConsole } from "@/components/admin-console";

export const metadata: Metadata = { title: "工作台管理" };

export default function AdminPage() { return <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">正在載入工作台管理…</div>}><AdminConsole /></Suspense>; }
