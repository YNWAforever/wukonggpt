"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  CirclePause,
  FileCheck2,
  FileWarning,
  RefreshCcw,
  ShieldAlert,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";

const lanes = [
  {
    title: "Source blocked",
    titleZh: "來源受阻",
    subtitle: "Freshness or contract prevents export",
    subtitleZh: "來源新鮮度或規格阻止輸出",
    icon: ShieldAlert,
    tone: "border-[#e0b4ae] bg-[#fbefed] text-[#87352e]",
    items: [
      { title: "Reference workbook", titleZh: "參考 workbook", sku: "500 rows", skuZh: "500 列", note: "Exported 21 May 2026 · contract evidence only", noteZh: "於 21 May 2026 匯出 · 只作規格證據", href: "/listings/new", action: "Replace source", actionZh: "取代來源檔" },
      { title: "Reserve Tawny Port", titleZh: "Reserve Tawny Port", sku: "0088", skuZh: "0088", note: "Stored row is stale; 63 echoed values may conflict", noteZh: "已儲存商品列過時；63 個帶入值可能衝突", href: "/listings/sample-stale-0088", action: "Open blocker", actionZh: "查看阻擋項" },
    ],
  },
  {
    title: "Import warnings",
    titleZh: "匯入警示",
    subtitle: "Visible raw values; no silent mutation",
    subtitleZh: "顯示原始值；不會靜默修改",
    icon: FileWarning,
    tone: "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]",
    items: [
      { title: "Bordeaux Discovery Set", titleZh: "Bordeaux Discovery Set", sku: "0214", skuZh: "0214", note: "Quantity raw value is -1", noteZh: "Quantity 原始值為 -1", href: "/listings/sample-negative-0214", action: "Review warning", actionZh: "審閱警示" },
      { title: "Vintage Sake Selection", titleZh: "Vintage Sake Selection", sku: "0371", skuZh: "0371", note: "Quantity raw value is 無限數量", noteZh: "Quantity 原始值為無限數量", href: "/listings/sample-unlimited-0371", action: "Review warning", actionZh: "審閱警示" },
    ],
  },
  {
    title: "Content review",
    titleZh: "內容審閱",
    subtitle: "Eight-field diffs need human decisions",
    subtitleZh: "8 個欄位差異須由人手決定",
    icon: CircleAlert,
    tone: "border-[#b9c8d3] bg-[#edf3f7] text-[#294e6b]",
    items: [
      { title: "Estate Blanc de Blancs", titleZh: "Estate Blanc de Blancs", sku: "0013", skuZh: "0013", note: "8 proposed content changes · sample source state", noteZh: "8 項建議內容修改 · 範例來源狀態", href: "/listings/sample-0013", action: "Review diff", actionZh: "審閱差異" },
      { title: "Summary gap cohort", titleZh: "摘要缺口群組", sku: "489 products", skuZh: "489 件商品", note: "Budget and wave size not yet confirmed", noteZh: "成本及批次大小尚未確認", href: "/batches", action: "Plan batch", actionZh: "規劃批次" },
    ],
  },
  {
    title: "Export and UAT",
    titleZh: "輸出及 UAT",
    subtitle: "Approved is not imported",
    subtitleZh: "已審批不等於已匯入",
    icon: FileCheck2,
    tone: "border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]",
    items: [
      { title: "Controlled test batch", titleZh: "受控測試批次", sku: "1–5 products", skuZh: "1–5 件商品", note: "Awaiting numeric-cell and leading-zero re-import evidence", noteZh: "等待數值欄位及前置零重新匯入證據", href: "/jobs", action: "Open UAT gate", actionZh: "開啟 UAT 關卡" },
    ],
  },
];

export default function QueuePage() {
  const { t } = useLocale();
  return (
    <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1540px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#c6d1d8] bg-[#edf3f7] text-[#294e6b]">{t("Opak 試點營運", "Opak pilot operations")}</Badge><span className="text-xs text-muted-foreground">{t("匿名化流程範例", "Anonymised workflow examples")}</span></div><h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("按風險排序的工作佇列", "Risk-ordered work queue")}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("按來源完整性、商品列警示、內容審閱及 SHOPLINE 重新匯入證據，推進下一項安全的人工作業。", "Advance the next safe human action across source integrity, row warnings, content review and SHOPLINE re-import proof.")}</p></div>
          <Button variant="outline" asChild className="h-11 self-start bg-white"><Link href="/catalog">{t("開啟商品目錄", "Open catalog")} <ArrowRight className="size-4" /></Link></Button>
        </div>

        <div className="mb-5 grid gap-3 rounded-2xl border bg-white p-4 shadow-[0_8px_30px_rgba(23,50,77,.05)] sm:grid-cols-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#fbefed] p-3"><ShieldAlert className="size-4 text-[#a53e35]" /><div><p className="text-lg font-bold tabular-nums">2</p><p className="text-[10px] text-muted-foreground">{t("來源阻擋項", "Source blockers")}</p></div></div>
          <div className="flex items-center gap-3 rounded-xl bg-[#faf5e9] p-3"><AlertTriangle className="size-4 text-[#b36a24]" /><div><p className="text-lg font-bold tabular-nums">7</p><p className="text-[10px] text-muted-foreground">{t("參考資料警示", "Reference warnings")}</p></div></div>
          <div className="flex items-center gap-3 rounded-xl bg-[#edf3f7] p-3"><CirclePause className="size-4 text-[#315f82]" /><div><p className="text-lg font-bold tabular-nums">489</p><p className="text-[10px] text-muted-foreground">{t("摘要缺口", "Summary gaps")}</p></div></div>
          <div className="flex items-center gap-3 rounded-xl bg-[#edf5f1] p-3"><CheckCircle2 className="size-4 text-[#2e6b58]" /><div><p className="text-lg font-bold tabular-nums">0</p><p className="text-[10px] text-muted-foreground">{t("已確認匯入", "Imports confirmed")}</p></div></div>
        </div>

        <section aria-label={t("可執行的商品目錄更新分流", "Actionable catalog-update lanes")} className="grid gap-4 xl:grid-cols-4">
          {lanes.map((lane) => { const Icon = lane.icon; return <div key={lane.title} className="min-w-0 rounded-2xl border bg-[#eeefeb]/70 p-3"><div className="mb-3 p-2"><div className="flex items-center justify-between"><span className={`grid size-8 place-items-center rounded-lg border ${lane.tone}`}><Icon className="size-4" /></span><Badge variant="outline" className="bg-white">{lane.items.length}</Badge></div><h2 className="mt-3 text-sm font-bold text-[#17324d]">{t(lane.titleZh, lane.title)}</h2><p className="mt-1 min-h-8 text-[10px] leading-4 text-muted-foreground">{t(lane.subtitleZh, lane.subtitle)}</p></div><div className="space-y-3">{lane.items.map((item) => <article key={`${item.sku}-${item.title}`} className="rounded-xl border bg-white p-4 shadow-[0_4px_14px_rgba(23,50,77,.04)]"><h3 className="text-sm font-bold leading-5">{t(item.titleZh, item.title)}</h3><code className="mt-2 block font-mono text-[10px] text-muted-foreground">{t(item.skuZh, item.sku)}</code><p className="mt-3 border-t pt-3 text-[11px] leading-5 text-muted-foreground">{t(item.noteZh, item.note)}</p><Button variant="ghost" size="sm" asChild className="mt-2 w-full justify-between px-1"><Link href={item.href}>{t(item.actionZh, item.action)}<ArrowRight className="size-3.5" /></Link></Button></article>)}</div></div>; })}
        </section>

        <section className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed bg-[#f8f7f3] p-4"><RefreshCcw className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><div><p className="text-xs font-bold">{t("不會靜默跳轉狀態", "No silent state jumps")}</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">{t("已批准產生 XLSX、檔案已產生、等待 SHOPLINE 匯入及已確認匯入，必須保持為獨立流程狀態。", "Approved for XLSX, file generated, awaiting SHOPLINE import and import confirmed remain separate workflow states.")}</p></div></section>
      </div>
    </div>
  );
}
