"use client";

import { useSearchParams } from "next/navigation";
import { AlertTriangle, CircleDashed, Database, KeyRound, LockKeyhole, Mail, PlugZap, UserPlus, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/components/locale-provider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

const capabilities = [
  { name: "Opak 71-column Bulk Update contract", repo: "ecommerce-os", evidence: "142 bilingual headers exact", availability: "Contract verified", tone: "pilot", note: "opak-2026-05 · Product ID keyed · 500-row reference" },
  { name: "Eight-field content enrichment", repo: "ecommerce-os", evidence: "Whitelist implemented", availability: "Pilot", tone: "pilot", note: "nameZh, summaries, SEO titles/descriptions and keywords only" },
  { name: "Ten locked/reference fields", repo: "ecommerce-os", evidence: "Application whitelist implemented", availability: "Protected", tone: "pilot", note: "Echo verbatim; blanking or regeneration is forbidden" },
  { name: "Pass-through and stock safeguards", repo: "ecommerce-os", evidence: "51 restricted values + 2 delta columns", availability: "Protected", tone: "pilot", note: "Pass-through values require a fresh baseline; deltas stay blank or +0" },
  { name: "Fresh-source export gate", repo: "ecommerce-os", evidence: "Risk documented", availability: "Not enforced", tone: "danger", note: "P0: stale rows may restore price, category or status values" },
  { name: "Changed-row XLSX round trip", repo: "ecommerce-os", evidence: "Reader/writer implemented", availability: "Needs controlled UAT", tone: "warning", note: "Minimal workbook writes all nonblank cells as text" },
  { name: "Attended enrichment batches", repo: "ecommerce-os", evidence: "Batch workflow implemented", availability: "Pilot", tone: "pilot", note: "One cohort, spend cap, wave size and manual advance" },
  { name: "New-product create export", repo: "ecommerce-os", evidence: "Separate custom 15-column CSV", availability: "Blocked", tone: "danger", note: "Real Opak Create template has not been provided or validated" },
  { name: "Images and product-shot delivery", repo: "ecommerce-os", evidence: "No Images column in update form", availability: "Not supported here", tone: "planned", note: "Belongs to the separate new-product workflow" },
  { name: "Variant product handling", repo: "ecommerce-os", evidence: "Columns exist; sample has 0 rows", availability: "Not validated", tone: "planned", note: "Do not enable without a representative Opak variant workbook" },
  { name: "Direct SHOPLINE API write", repo: "ecommerce-os", evidence: "Connector code exists", availability: "Production disabled", tone: "warning", note: "Bulk Update pilot remains manual download and re-import" },
];

const zh: Record<string, string> = {
  "Opak 71-column Bulk Update contract": "Opak 71 欄 Bulk Update 規格",
  "142 bilingual headers exact": "142 個精確雙語表頭",
  "Contract verified": "規格已驗證",
  "opak-2026-05 · Product ID keyed · 500-row reference": "opak-2026-05 · 以 Product ID 為 key · 500 列參考",
  "Eight-field content enrichment": "8 欄內容補全",
  "Whitelist implemented": "已實作白名單",
  Pilot: "試點",
  "nameZh, summaries, SEO titles/descriptions and keywords only": "只限 nameZh、摘要、SEO 標題／簡介及關鍵字",
  "Ten locked/reference fields": "10 個 locked／參考欄位",
  "Application whitelist implemented": "已實作應用程式白名單",
  Protected: "受保護",
  "Echo verbatim; blanking or regeneration is forbidden": "逐字帶入；禁止清空或重新產生",
  "Pass-through and stock safeguards": "Pass-through 及庫存保障",
  "51 restricted values + 2 delta columns": "51 個受限值 + 2 個增減欄位",
  "Pass-through values require a fresh baseline; deltas stay blank or +0": "Pass-through 值須使用最新 baseline；增減值保持空白或 +0",
  "Fresh-source export gate": "最新來源輸出關卡",
  "Risk documented": "風險已記錄",
  "Not enforced": "未強制執行",
  "P0: stale rows may restore price, category or status values": "P0：過時商品列可能還原價格、分類或狀態值",
  "Changed-row XLSX round trip": "已修改商品列 XLSX 往返流程",
  "Reader/writer implemented": "Reader／writer 已實作",
  "Needs controlled UAT": "須進行受控 UAT",
  "Minimal workbook writes all nonblank cells as text": "最小 workbook 把所有非空白儲存格寫成文字",
  "Attended enrichment batches": "人工推進內容補全批次",
  "Batch workflow implemented": "批次流程已實作",
  "One cohort, spend cap, wave size and manual advance": "一個群組、成本上限、批次大小及手動推進",
  "New-product create export": "新商品 Create 輸出",
  "Separate custom 15-column CSV": "獨立自訂 15 欄 CSV",
  Blocked: "已阻擋",
  "Real Opak Create template has not been provided or validated": "尚未提供或驗證真實 Opak Create template",
  "Images and product-shot delivery": "圖片及商品相片交付",
  "No Images column in update form": "更新表沒有 Images 欄位",
  "Not supported here": "此處不支援",
  "Belongs to the separate new-product workflow": "屬於獨立新商品流程",
  "Variant product handling": "Variant 商品處理",
  "Columns exist; sample has 0 rows": "欄位存在；範例有 0 列",
  "Not validated": "尚未驗證",
  "Do not enable without a representative Opak variant workbook": "沒有具代表性的 Opak variant workbook 前不得啟用",
  "Direct SHOPLINE API write": "直接 SHOPLINE API 寫入",
  "Connector code exists": "Connector code 已存在",
  "Production disabled": "正式環境已停用",
  "Bulk Update pilot remains manual download and re-import": "Bulk Update 試點維持手動下載及重新匯入",
};

function AvailabilityBadge({ tone, children }: { tone: string; children: React.ReactNode }) {
  const styles: Record<string, string> = { info: "border-[#b9c8d3] bg-[#edf3f7] text-[#294e6b]", pilot: "border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]", warning: "border-[#d9b18b] bg-[#fbf2e8] text-[#7a4214]", danger: "border-[#e0b4ae] bg-[#fbefed] text-[#87352e]", planned: "border-[#c8ced2] bg-[#f4f5f4] text-[#4c5c68]" };
  return <Badge variant="outline" className={`${styles[tone]} rounded-md text-[9px]`}>{children}</Badge>;
}

export function AdminConsole() {
  const { t } = useLocale();
  const tr = (en: string) => t(zh[en] ?? en, en);
  const searchParams = useSearchParams();
  const requested = searchParams.get("tab");
  const initial = requested === "integrations" ? "integrations" : requested === "system" ? "system" : requested === "support" ? "system" : "members";
  return <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10"><div className="mx-auto max-w-[1480px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8"><div className="mb-6"><div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#d6c39e] bg-[#faf5e9] text-[#76561e]">{t("只限管理員審閱", "Admin-only review")}</Badge><span className="text-xs text-muted-foreground">{t("此 Site 所有控制均不會修改資料", "All controls are non-mutating in this Site")}</span></div><h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("工作台管理", "Workspace administration")}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("把成員、連接設定、內容政策及有來源支持的功能實況清楚分開。", "Separate membership, connection configuration, content policy and source-backed capability truth.")}</p></div>
    <Tabs defaultValue={initial}><div className="overflow-x-auto"><TabsList className="h-auto min-w-max justify-start rounded-xl border bg-white p-1"><TabsTrigger value="members" className="min-h-10 px-4">{t("成員", "Members")}</TabsTrigger><TabsTrigger value="integrations" className="min-h-10 px-4">{t("整合", "Integrations")}</TabsTrigger><TabsTrigger value="policy" className="min-h-10 px-4">{t("品牌及政策", "Brand & policy")}</TabsTrigger><TabsTrigger value="system" className="min-h-10 px-4">{t("系統實況", "System truth")}</TabsTrigger></TabsList></div>
      <TabsContent value="members" className="mt-5"><div className="grid gap-5 xl:grid-cols-[1fr_360px]"><section className="overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="flex items-center justify-between border-b p-5"><div><h2 className="text-base font-bold text-[#17324d]">{t("成員", "Members")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("範例身份展示清晰角色及最後一名管理員保護。", "Sample identities demonstrate role clarity and last-admin protection.")}</p></div><Button size="sm" disabled><UserPlus className="size-4" /> {t("邀請成員", "Invite member")}</Button></div><div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>{t("成員", "Member")}</TableHead><TableHead>{t("角色", "Role")}</TableHead><TableHead>{t("權限說明", "Plain-language access")}</TableHead><TableHead>{t("狀態", "Status")}</TableHead></TableRow></TableHeader><TableBody>{[
        ["Review Owner", "審閱負責人", "owner", "擁有完整工作台及成員控制權", "Full workspace and membership control"], ["Catalog Reviewer", "商品目錄審閱者", "reviewer", "審閱、批准及交付", "Review, approve and deliver"], ["Catalog Operator", "商品目錄操作員", "operator", "上載、處理、修改及解決警示", "Upload, process, edit and resolve flags"], ["Audit Viewer", "稽核檢視者", "viewer", "唯讀工作台權限", "Read-only workspace access"],
      ].map(([name, nameZh, role, accessZh, access]) => <TableRow key={role}><TableCell><div className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-[#edf3f7] text-[10px] font-bold text-[#315f82]">{name.split(" ").map((word) => word[0]).join("")}</span><div><p className="text-xs font-semibold">{t(nameZh, name)}</p><p className="text-[10px] text-muted-foreground">sample@workspace.invalid</p></div></div></TableCell><TableCell><Badge variant="outline" className="capitalize">{t(({ owner: "擁有人", reviewer: "審閱者", operator: "操作員", viewer: "檢視者" } as Record<string, string>)[role], role)}</Badge></TableCell><TableCell className="text-xs text-muted-foreground">{t(accessZh, access)}</TableCell><TableCell><span className="inline-flex items-center gap-1.5 text-xs text-[#2e6b58]"><span className="size-1.5 rounded-full bg-[#2e6b58]" />{t("使用中", "Active")}</span></TableCell></TableRow>)}</TableBody></Table></div></section><aside className="space-y-4"><section className="rounded-2xl border bg-[#17324d] p-5 text-white"><Users className="size-5 text-[#efc89f]" /><h2 className="mt-4 text-base font-bold">{t("角色安全", "Role safety")}</h2><p className="mt-2 text-xs leading-5 text-white/65">{t("隱藏按鈕不等於授權。API 及 domain 檢查必須保留角色等級及工作台範圍。", "Hiding a button is not authorization. API and domain checks must preserve role rank and workspace scoping.")}</p></section><section className="rounded-2xl border bg-white p-5"><div className="flex items-center gap-2"><Mail className="size-4 text-[#315f82]" /><h2 className="text-sm font-bold">{t("邀請實況", "Invitation truth")}</h2></div><p className="mt-2 text-[11px] leading-5 text-muted-foreground">{t("現有路由會建立邀請記錄，但本身不能證明電郵已送出。介面文字必須區分「已建立邀請」與「已送達電郵」。", "The current route creates an invitation record but does not itself prove that an email was sent. UI copy must distinguish “invite created” from “email delivered”.")}</p></section></aside></div></TabsContent>

      <TabsContent value="integrations" className="mt-5"><div className="grid gap-5 xl:grid-cols-[1fr_380px]"><section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6"><div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between"><div className="flex items-start gap-4"><span className="grid size-11 place-items-center rounded-xl bg-[#edf3f7] text-[#315f82]"><PlugZap className="size-5" /></span><div><div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold text-[#17324d]">SHOPLINE</h2><AvailabilityBadge tone="warning">{t("手動 Bulk Update · 須進行 UAT", "Manual Bulk Update · UAT required")}</AvailabilityBadge></div><p className="mt-2 text-xs leading-5 text-muted-foreground">{t("Opak 試點採用 71 欄 XLSX 往返流程。Wukong 產生檔案供操作員重新匯入；不會聲稱遠端寫入已成功。", "The Opak pilot uses a 71-column XLSX round trip. Wukong generates an artifact for an operator to re-import; it does not claim a successful remote write.")}</p></div></div><Button variant="outline" size="sm" disabled>{t("測試連接", "Test connection")}</Button></div><dl className="mt-5 grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-[#fafaf8] p-4"><dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("更新規格", "Update contract")}</dt><dd className="mt-2 text-sm font-bold">opak-2026-05 · {t("71 欄", "71 columns")}</dd><p className="mt-1 text-[10px] text-muted-foreground">{t("已驗證精確雙語表頭", "Exact bilingual headers verified")}</p></div><div className="rounded-xl bg-[#fafaf8] p-4"><dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("匯入接受度", "Import acceptance")}</dt><dd className="mt-2 text-sm font-bold text-[#8d4e17]">{t("尚未證明", "Not yet proven")}</dd><p className="mt-1 text-[10px] text-muted-foreground">{t("須進行 1–5 件商品受控 UAT", "Requires a 1–5 product controlled UAT")}</p></div><div className="rounded-xl bg-[#fafaf8] p-4"><dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("交付模式", "Delivery mode")}</dt><dd className="mt-2 text-sm font-bold">{t("下載 → 手動重新匯入 SHOPLINE", "Download → manual SHOPLINE re-import")}</dd></div><div className="rounded-xl bg-[#fafaf8] p-4"><dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("直接發佈關卡", "Direct publish gate")}</dt><dd className="mt-2 text-sm font-bold">SHOPLINE_PUBLISH_ENABLED=false</dd></div></dl><div className="mt-5 flex gap-3 rounded-xl border border-[#d9b18b] bg-[#fbf2e8] p-4 text-[11px] leading-5 text-[#7a4214]"><AlertTriangle className="mt-0.5 size-4 shrink-0" /><span>{t("每個批次前必須使用最新匯出檔。已核實的五月參考 workbook 絕不能重新上載至 SHOPLINE。", "A fresh export is mandatory before every batch. The verified May reference workbook must never be uploaded back to SHOPLINE.")}</span></div></section><aside className="space-y-4"><section className="rounded-2xl border bg-white p-5"><KeyRound className="size-5 text-[#315f82]" /><h2 className="mt-4 text-sm font-bold">{t("識別資料處理", "Identifier handling")}</h2><ul className="mt-3 space-y-2 text-[11px] leading-5 text-muted-foreground"><li>• {t("Product ID 及 SHOPLINE keys 逐字保留。", "Product ID and SHOPLINE keys stay verbatim.")}</li><li>• {t("SKU 及 Barcode 一律保持為文字。", "SKU and Barcode always remain strings.")}</li><li>• {t("庫存增減值保持中性：原始空白或 +0。", "Stock deltas remain neutral: original blank or +0.")}</li></ul></section><section className="rounded-2xl border bg-[#17324d] p-5 text-white"><LockKeyhole className="size-5 text-[#efc89f]" /><h2 className="mt-4 text-sm font-bold">{t("檔案界線", "Artifact boundary")}</h2><p className="mt-2 text-[11px] leading-5 text-white/65">{t("新商品建立、完整描述及商品圖片須使用另一個已驗證 SHOPLINE template。", "New-product creation, full descriptions and product images require another validated SHOPLINE template.")}</p></section></aside></div></TabsContent>

      <TabsContent value="policy" className="mt-5"><div className="grid gap-5 xl:grid-cols-[1fr_360px]"><section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6"><h2 className="text-base font-bold text-[#17324d]">{t("品牌及內容政策", "Brand and content policy")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("目前執行環境只會儲存品牌背景顏色。以下欄位只屬產品方向範例，並保持停用。", "Only the brand background color is currently persisted by the runtime. Fields below are product-direction examples and remain disabled.")}</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">{t("品牌背景顏色", "Brand background color")}<Input type="color" defaultValue="#17324d" className="mt-2 h-11 p-1" disabled /></label><label className="text-xs font-semibold">{t("必需事實政策", "Required fact policy")}<Input className="mt-2" value={t("尚未儲存", "Not yet persisted")} readOnly disabled /></label></div><label className="mt-4 block text-xs font-semibold">{t("品牌語調", "Brand tone")}<Textarea className="mt-2 min-h-24" value={t("規劃中設定 — 執行環境尚未使用", "Planned setting — no runtime consumer yet")} readOnly disabled /></label><label className="mt-4 block text-xs font-semibold">{t("禁止聲稱", "Prohibited claims")}<Textarea className="mt-2 min-h-24" value={t("規劃中設定 — 不可只在 frontend 儲存政策", "Planned setting — do not save frontend-only policy")} readOnly disabled /></label><Button className="mt-5" disabled>{t("儲存已持久化設定", "Save persisted settings")}</Button></section><aside className="rounded-2xl border bg-[#17324d] p-5 text-white"><Database className="size-5 text-[#efc89f]" /><h2 className="mt-4 text-base font-bold">{t("先儲存，才可顯示為可修改", "Persist before presenting")}</h2><p className="mt-2 text-xs leading-5 text-white/65">{t("只有 backend 能儲存設定且流程實際使用時，設定才應顯示為可修改。", "A setting should appear editable only after the backend persists it and the workflow actually consumes it.")}</p></aside></div></TabsContent>

      <TabsContent value="system" className="mt-5"><section className="overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="border-b p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><h2 className="text-base font-bold text-[#17324d]">{t("功能實況矩陣", "Capability truth matrix")}</h2><p className="mt-1 max-w-3xl text-[11px] leading-5 text-muted-foreground">{t("規格相容性、來源實作及 SHOPLINE 真實接受度是三項獨立聲明。", "Contract compatibility, source implementation and real SHOPLINE acceptance are separate claims.")}</p></div><Badge variant="outline" className="self-start">{t("更新於 29 Aug 2026", "Updated 29 Aug 2026")}</Badge></div></div><div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>{t("功能", "Capability")}</TableHead><TableHead>Repository</TableHead><TableHead>{t("來源證據", "Source evidence")}</TableHead><TableHead>{t("可用狀態", "Availability")}</TableHead><TableHead>{t("營運備註", "Operational note")}</TableHead></TableRow></TableHeader><TableBody>{capabilities.map((capability) => <TableRow key={capability.name}><TableCell className="min-w-[220px] text-xs font-semibold">{tr(capability.name)}</TableCell><TableCell><code className="font-mono text-[9px] text-muted-foreground">{capability.repo}</code></TableCell><TableCell className="text-xs">{tr(capability.evidence)}</TableCell><TableCell><AvailabilityBadge tone={capability.tone}>{tr(capability.availability)}</AvailabilityBadge></TableCell><TableCell className="min-w-[260px] text-[11px] leading-5 text-muted-foreground">{tr(capability.note)}</TableCell></TableRow>)}</TableBody></Table></div><div className="flex gap-3 border-t bg-[#fafaf8] p-4 text-[10px] leading-4 text-muted-foreground"><CircleDashed className="mt-0.5 size-3.5 shrink-0" /><span>{t("正式環境前 P0：強制執行來源新鮮度及不可變 fingerprint 檢查，然後通過受控 SHOPLINE 重新匯入 UAT。", "P0 before production: enforce source freshness and immutable fingerprint checks, then pass the controlled SHOPLINE re-import UAT.")}</span></div></section></TabsContent>
    </Tabs>
  </div></div>;
}
