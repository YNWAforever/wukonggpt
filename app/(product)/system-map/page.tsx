"use client";

import { CheckCircle2, CircleDashed, Code2, Database, ShieldCheck } from "lucide-react";

import { useLocale } from "@/components/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const routes = [
  ["/dashboard", "Opak 控制總覽", "Opak control overview", "審閱 Site", "Review Site", "來源新鮮度、規格完整性、缺口群組及 UAT 阻擋項", "Source freshness, contract integrity, gap cohorts and UAT blockers"],
  ["/catalog", "現有商品目錄", "Existing-product catalog", "審閱 Site", "Review Site", "500 列彙總概況及匿名化商品範例", "500-row aggregate profile with anonymised product examples"],
  ["/queue", "營運工作佇列", "Operational work queue", "審閱 Site", "Review Site", "來源、警示、審閱及輸出／UAT 分流", "Source, warning, review and export/UAT lanes"],
  ["/listings/new", "Bulk Update 匯入", "Bulk Update intake", "審閱 Site", "Review Site", "以現有商品 XLSX 為主；Create 仍被阻擋", "Existing-product XLSX is primary; Create remains blocked"],
  ["/batches", "人工推進內容補全批次", "Attended enrichment batches", "審閱 Site", "Review Site", "一個群組、成本上限、批次大小及手動推進", "One cohort, spend cap, wave size and manual advance"],
  ["/listings/[id]", "8 欄證據審閱", "Eight-field evidence review", "審閱 Site", "Review Site", "整個版本審批及不可變欄位確認", "Whole-version approval with immutable-field confirmations"],
  ["/jobs", "檔案及匯入證據", "Artifact and import evidence", "審閱 Site", "Review Site", "產生檔案與確認 SHOPLINE 匯入保持獨立", "File generation and SHOPLINE import confirmation remain separate"],
  ["/quality", "Opak 內容缺口群組", "Opak content-gap cohorts", "審閱 Site", "Review Site", "只顯示參考數量；不虛構模型或成本遙測", "Reference counts only; no invented model or cost telemetry"],
  ["/admin", "規格及功能實況", "Contract and capability truth", "審閱 Site", "Review Site", "UAT、variant、圖片、Create 及即時寫入界線", "UAT, variant, image, Create and live-write boundaries"],
  ["/pilot", "公開定位及申請", "Public positioning and intake", "公開對齊", "Public alignment", "解釋適用範圍，不複製商戶營運功能", "Explains fit without duplicating merchant operations"],
];

const backendContracts = [
  ["POST /api/listings/import", "解析 71 欄來源並儲存 baseline", "Parse a 71-column source and persist its baseline", "已在執行環境實作", "Implemented in runtime"],
  ["POST /api/enrichment-batches", "建立一個設有成本門檻的內容缺口群組", "Create one budgeted content-gap cohort", "已在執行環境實作", "Implemented in runtime"],
  ["POST /api/enrichment-batches/:id/advance", "人手加入下一個人工推進批次", "Manually enqueue the next attended wave", "已在執行環境實作", "Implemented in runtime"],
  ["GET /api/catalog", "Catalog endpoint 已存在；仍須擴展分頁及缺口標記", "Catalog endpoint exists; pagination and gap flags still need extension", "須擴展", "Needs extension"],
  ["GET /api/enrichment-batches", "導覽或重新載入後還原批次及 wave 狀態", "Restore batch and wave state after navigation or reload", "尚未提供", "Missing"],
  ["POST /api/listings/bulk-approve", "審批已審閱版本而不繞過欄位關卡", "Approve reviewed versions without bypassing field gates", "執行環境規格", "Runtime contract"],
  ["POST /api/listings/:id/deliver", "以 method: bulk_form 產生已修改商品列", "Generate changed rows with method: bulk_form", "受控 UAT", "Controlled UAT"],
];

function StatusBadge({ status, label }: { status: string; label: string }) {
  const positive = status === "Implemented in runtime" || status === "Runtime contract";
  const warning = status === "Controlled UAT";
  return <Badge variant="outline" className={positive ? "border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]" : warning ? "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]" : "border-[#c8ced2] bg-[#f4f5f4] text-[#4c5c68]"}>{positive && <CheckCircle2 className="size-3" />}{label}</Badge>;
}

export default function SystemMapPage() {
  const { t } = useLocale();
  return <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10"><div className="mx-auto max-w-[1480px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8"><div className="mb-6"><div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#c6d1d8] bg-[#edf3f7] text-[#294e6b]">{t("Opak 試點圖", "Opak pilot map")}</Badge><span className="text-xs text-muted-foreground">{t("更新於 29 Aug 2026 · 審閱 Site 不會修改商戶資料", "Updated 29 Aug 2026 · review Site does not mutate merchant data")}</span></div><h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("路由及規格圖", "Route and contract map")}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("介面、執行環境規格及 SHOPLINE 接受證明刻意分開。已產生 XLSX 只是一份檔案，不代表匯入已完成。", "The interface, runtime contracts and SHOPLINE acceptance proof are deliberately separated. A generated XLSX is an artifact—not evidence of a completed import.")}</p></div>
    <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[[Code2,"10",t("已對應產品路由", "Mapped product routes")],[ShieldCheck,"8",t("可修改內容欄位", "Writable content fields")],[Database,"10",t("Locked 參考欄位", "Locked reference fields")],[CircleDashed,"0",t("已啟用正式寫入", "Production writes enabled")]].map(([Icon,value,label]) => { const I=Icon as typeof Code2; return <article key={String(label)} className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.05)]"><I className="size-4 text-[#315f82]" /><p className="mt-4 text-2xl font-bold text-[#17324d] tabular-nums">{String(value)}</p><p className="mt-1 text-[10px] text-muted-foreground">{String(label)}</p></article>; })}</div>
    <section className="overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="border-b p-5"><h2 className="text-base font-bold text-[#17324d]">{t("操作員路由", "Operator routes")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("所有範例均使用彙總或匿名化資料；此 Site 不包含參考 workbook。", "All examples use aggregate or anonymised data; the reference workbook is not bundled into this Site.")}</p></div><div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>{t("路由", "Route")}</TableHead><TableHead>{t("操作目的", "Operator purpose")}</TableHead><TableHead>{t("介面", "Surface")}</TableHead><TableHead>{t("如實處理方式", "Truthful treatment")}</TableHead></TableRow></TableHeader><TableBody>{routes.map(([route,purposeZh,purposeEn,surfaceZh,surfaceEn,treatmentZh,treatmentEn]) => <TableRow key={route}><TableCell><code className="font-mono text-[10px] font-bold">{route}</code></TableCell><TableCell className="min-w-[240px] text-xs">{t(purposeZh, purposeEn)}</TableCell><TableCell><StatusBadge status={surfaceEn} label={t(surfaceZh, surfaceEn)} /></TableCell><TableCell className="min-w-[320px] text-[11px] leading-5 text-muted-foreground">{t(treatmentZh, treatmentEn)}</TableCell></TableRow>)}</TableBody></Table></div></section>
    <section className="mt-5 overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="border-b p-5"><h2 className="text-base font-bold text-[#17324d]">{t("執行環境 API 規格", "Runtime API contracts")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("以下為整合要求，不代表審閱 Site 已連接。", "These are integration requirements, not claims that the review Site is connected.")}</p></div><div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>Endpoint</TableHead><TableHead>{t("責任", "Responsibility")}</TableHead><TableHead>{t("狀態", "Status")}</TableHead></TableRow></TableHeader><TableBody>{backendContracts.map(([endpoint,responsibilityZh,responsibilityEn,statusZh,statusEn]) => <TableRow key={endpoint}><TableCell className="min-w-[280px]"><code className="font-mono text-[10px] font-bold">{endpoint}</code></TableCell><TableCell className="min-w-[360px] text-xs text-muted-foreground">{t(responsibilityZh, responsibilityEn)}</TableCell><TableCell><StatusBadge status={statusEn} label={t(statusZh, statusEn)} /></TableCell></TableRow>)}</TableBody></Table></div><div className="flex gap-3 border-t bg-[#fafaf8] p-4 text-[10px] leading-4 text-muted-foreground"><CircleDashed className="mt-0.5 size-3.5 shrink-0" /><span>{t("正式環境關卡：驗證最新來源、不可變 fingerprint，以及成功完成 1–5 件商品的 SHOPLINE 重新匯入 UAT。", "Production gate: fresh-source validation, immutable fingerprints and a successful 1–5 product SHOPLINE re-import UAT.")}</span></div></section>
  </div></div>;
}
