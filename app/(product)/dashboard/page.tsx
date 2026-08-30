"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircleDashed,
  FileCheck2,
  FileSpreadsheet,
  Layers3,
  LockKeyhole,
  RefreshCcw,
  ShieldAlert,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLocale } from "@/components/locale-provider";
import { opakBulkUpdateContract, opakReferenceProfile } from "@/lib/opak-contract";

const priorities = [
  {
    title: "Replace the reference workbook with a fresh export",
    titleZh: "以最新匯出檔取代參考 workbook",
    status: "Production blocker",
    statusZh: "正式環境阻擋項",
    statusClass: "border-[#e0b4ae] bg-[#fbefed] text-[#87352e]",
    detail: `The verified ${opakBulkUpdateContract.sourceDate} file is contract evidence only and may carry stale merchant values.`,
    detailZh: `已核實的 ${opakBulkUpdateContract.sourceDate} 檔案只用作規格證據，可能包含過時的商戶資料。`,
    href: "/listings/new",
    action: "Open intake",
    actionZh: "開啟匯入",
    icon: RefreshCcw,
  },
  {
    title: "Review the missing-summary cohort",
    titleZh: "審閱缺少摘要的商品群組",
    status: "489 products",
    statusZh: "489 件商品",
    statusClass: "border-[#b9c8d3] bg-[#edf3f7] text-[#294e6b]",
    detail: "Select one bounded cohort, set a spend cap and advance small waves manually.",
    detailZh: "選擇一個受控群組、設定成本門檻，並逐批人手推進。",
    href: "/batches",
    action: "Plan batch",
    actionZh: "規劃批次",
    icon: Layers3,
  },
  {
    title: "Verify XLSX type fidelity in SHOPLINE",
    titleZh: "在 SHOPLINE 驗證 XLSX 資料格式",
    status: "Controlled UAT",
    statusZh: "受控 UAT",
    statusClass: "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]",
    detail: "Test 1–5 products including SKU 0013, a leading-zero Barcode and numeric price cells.",
    detailZh: "以 1–5 件商品測試，包括 SKU 0013、前置零 Barcode 及數值價格欄位。",
    href: "/jobs",
    action: "View UAT gate",
    actionZh: "查看 UAT 關卡",
    icon: FileCheck2,
  },
  {
    title: "Keep new-product creation separated",
    titleZh: "新商品建立維持獨立流程",
    status: "Create blocked",
    statusZh: "建立流程未開放",
    statusClass: "border-[#c8ced2] bg-[#f4f5f4] text-[#4c5c68]",
    detail: "The update workbook has no Product Handle, full description or Images column.",
    detailZh: "更新 workbook 沒有 Product Handle、完整描述或 Images 欄位。",
    href: "/admin?tab=system",
    action: "Review capability truth",
    actionZh: "查看功能實況",
    icon: ShieldAlert,
  },
];

const workflow = [
  ["1", "最新匯出檔", "Fresh export", "最新 SHOPLINE 快照", "Latest SHOPLINE snapshot"],
  ["2", "規格檢查", "Contract check", "71 欄 · 2 層表頭", "71 columns · 2 headers"],
  ["3", "受控 AI", "Bounded AI", "一個缺口群組 · 成本門檻", "One gap cohort · spend cap"],
  ["4", "人工比對", "Human diff", "8 個可修改欄位", "Eight writable fields"],
  ["5", "已修改商品列", "Changed rows", "51 個 pass-through · 10 個 locked · 2 個中性增減值", "51 echoed · 10 locked · 2 neutral deltas"],
  ["6", "手動匯入", "Manual import", "記錄 SHOPLINE 結果", "SHOPLINE result recorded"],
];

export default function DashboardPage() {
  const { t } = useLocale();
  return (
    <div className="subtle-grid pb-24 lg:pb-10">
      <div className="mx-auto max-w-[1480px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]">{t("Opak 71 欄規格已確認", "Opak 71-column contract confirmed")}</Badge><span className="text-xs text-muted-foreground">{t("參考快照", "Reference snapshot")} · {opakBulkUpdateContract.sourceDate} · {t("並非即時庫存", "not live inventory")}</span></div>
            <h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("SHOPLINE 商品目錄更新控制台", "SHOPLINE catalog update control")}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("安全管理現有商品內容補全流程：最新來源檔、明確欄位界線、人工推進 AI 批次、人工審批及重新匯入證據。", "Operate a safe existing-product enrichment loop: fresh source, exact field boundary, attended AI batches, human approval and manual re-import evidence.")}</p>
          </div>
          <div className="flex flex-wrap gap-2"><Button variant="outline" asChild className="h-11 bg-white"><Link href="/catalog">{t("瀏覽商品目錄", "Browse catalog")} <ArrowRight className="size-4" /></Link></Button><Button asChild className="h-11 bg-[#b36a24] text-white hover:bg-[#8d4e17]"><Link href="/listings/new"><FileSpreadsheet className="size-4" /> {t("匯入最新更新表", "Import fresh update form")}</Link></Button></div>
        </div>

        <section aria-labelledby="health-title" className="mb-5 overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]">
          <div className="grid divide-y lg:grid-cols-[1.35fr_repeat(4,1fr)] lg:divide-x lg:divide-y-0">
            <div className="relative overflow-hidden p-5 sm:p-6"><div className="absolute inset-y-0 left-0 w-1 bg-[#a53e35]" /><div className="flex items-start justify-between gap-4"><div><p id="health-title" className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{t("正式環境準備度", "Production readiness")}</p><p className="mt-2 text-lg font-bold text-[#87352e]">{t("仍需最新來源檔及 UAT", "Fresh source + UAT required")}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{t("欄位規格已驗證；SHOPLINE 實際重新匯入相容性尚未證明。", "Contract fit is proven. Live SHOPLINE re-import compatibility is not.")}</p></div><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fbefed] text-[#a53e35]"><AlertTriangle className="size-5" /></span></div></div>
            {[
              [t("現有商品", "Existing products"), String(opakBulkUpdateContract.productRows), t("Product ID 均唯一", "Unique Product IDs")],
              [t("繁中名稱缺口", "ZH name gaps"), String(opakReferenceProfile.untranslatedNames), t("中英文名稱相同", "EN and ZH identical")],
              [t("缺少商品摘要", "Missing summaries"), String(opakReferenceProfile.missingSummaries), t("最大缺口群組", "Largest cohort")],
              [t("參考資料警示", "Reference flags"), String(opakBulkUpdateContract.warnings), t("4 筆負數庫存 · 1 筆無限數量 · 2 筆缺少分類", "4 negative qty · 1 unlimited · 2 category")],
            ].map(([label, value, note]) => <div key={label} className="p-5 sm:p-6"><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-bold tracking-[-0.04em] text-[#17324d] tabular-nums">{value}</p><p className="mt-1 text-[11px] text-muted-foreground">{note}</p></div>)}
          </div>
        </section>

        <section className="mb-5 rounded-2xl border bg-[#17324d] p-5 text-white shadow-[0_8px_30px_rgba(23,50,77,.12)] sm:p-6" aria-labelledby="workflow-title">
          <div className="flex flex-col gap-3 border-b border-white/12 pb-5 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">{t("主要營運流程", "Primary operating flow")}</p><h2 id="workflow-title" className="mt-2 text-xl font-bold">{t("安全 Bulk Update 往返流程", "Safe Bulk Update round trip")}</h2></div><Badge className="self-start border-white/15 bg-white/10 text-white" variant="outline">{t("手動匯入 · 人工控制", "Manual import · human-controlled")}</Badge></div>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">{workflow.map(([step, titleZh, titleEn, noteZh, noteEn]) => <li key={step} className="rounded-xl border border-white/12 bg-white/[0.055] p-4"><span className="grid size-6 place-items-center rounded-full bg-[#d39a63] text-[10px] font-bold text-[#17324d]">{step}</span><p className="mt-3 text-xs font-bold">{t(titleZh, titleEn)}</p><p className="mt-1 text-[10px] leading-4 text-white/55">{t(noteZh, noteEn)}</p></li>)}</ol>
        </section>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,.75fr)]">
          <section aria-labelledby="priority-title" className="overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]">
            <div className="flex flex-col gap-2 border-b px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div><h2 id="priority-title" className="text-base font-bold text-[#17324d]">{t("優先控制項", "Priority controls")}</h2><p className="mt-1 text-xs text-muted-foreground">{t("按商戶風險及試點準備度排序。", "Ordered by merchant risk and pilot readiness.")}</p></div><Button variant="ghost" size="sm" asChild className="self-start sm:self-auto"><Link href="/queue">{t("查看完整工作佇列", "View full queue")} <ArrowRight className="size-3.5" /></Link></Button></div>
            <div className="divide-y">{priorities.map((item) => { const Icon = item.icon; return <article key={item.title} className="grid gap-3 px-5 py-4 transition-colors hover:bg-[#fafaf8] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-6"><div className="flex min-w-0 items-start gap-3.5"><span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border bg-white text-[#506070] shadow-sm"><Icon className="size-[17px]" /></span><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-bold text-[#182432]">{t(item.titleZh, item.title)}</h3><Badge variant="outline" className={`${item.statusClass} rounded-md text-[10px]`}>{t(item.statusZh, item.status)}</Badge></div><p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{t(item.detailZh, item.detail)}</p></div></div><Button variant="outline" size="sm" asChild className="ml-12 h-9 justify-between bg-white sm:ml-0 sm:min-w-[150px]"><Link href={item.href}>{t(item.actionZh, item.action)}<ArrowRight className="size-3.5" /></Link></Button></article>; })}</div>
          </section>

          <div className="space-y-5">
            <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{t("欄位規格範圍", "Contract surface")}</p><h2 className="mt-2 text-lg font-bold text-[#17324d]">{t("8 個 AI 目標 · 63 個非 AI 欄位", "8 AI targets · 63 non-AI")}</h2></div><LockKeyhole className="size-5 text-[#76561e]" /></div><Progress value={11} className="mt-5 h-2" /><p className="mt-3 text-[11px] leading-5 text-muted-foreground">{t("正式輸出必須保留 10 個 locked 欄位、由最新已驗證來源帶入 51 個受限/pass-through 值，並維持 2 個庫存增減欄位為中性。", "Production delivery must preserve ten locked cells, echo 51 restricted/pass-through values from a freshly validated source, and keep two stock-delta safeguards neutral.")}</p><div className="mt-5 grid grid-cols-3 gap-2 border-t pt-4 text-center"><div><span className="block text-lg font-bold tabular-nums">71</span><span className="text-[9px] text-muted-foreground">{t("欄位", "Columns")}</span></div><div><span className="block text-lg font-bold tabular-nums">8</span><span className="text-[9px] text-muted-foreground">{t("AI 目標", "AI targets")}</span></div><div><span className="block text-lg font-bold tabular-nums">+0 / blank</span><span className="text-[9px] text-muted-foreground">{t("中性增減值", "Neutral deltas")}</span></div></div></section>
            <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="flex items-center gap-2"><FileCheck2 className="size-4 text-[#315f82]" /><h2 className="text-sm font-bold text-[#17324d]">{t("功能實況", "Capability truth")}</h2></div><ul className="mt-4 space-y-3 text-[11px] leading-5"><li className="flex gap-2"><Check className="mt-0.5 size-3.5 shrink-0 text-[#2e6b58]" />{t("已驗證 71 欄表頭規格。", "71-column header contract verified.")}</li><li className="flex gap-2"><CircleDashed className="mt-0.5 size-3.5 shrink-0 text-[#76561e]" />{t("往返流程仍需受控 UAT。", "Round-trip requires controlled UAT.")}</li><li className="flex gap-2"><ShieldAlert className="mt-0.5 size-3.5 shrink-0 text-[#a53e35]" />{t("新商品及 Images 仍未開放。", "New product and Images remain blocked.")}</li></ul></section>
          </div>
        </div>

        <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-dashed border-[#c9cece] bg-[#f8f7f3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><CircleDashed className="mt-0.5 size-4 shrink-0 text-[#506070]" /><div><p className="text-xs font-bold text-[#253441]">{t("已產生檔案 ≠ SHOPLINE 已確認匯入", "File generated ≠ SHOPLINE import confirmed")}</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">{t("只有商戶記錄 SHOPLINE 匯入結果或錯誤檔案後，流程才算完成。", "The workflow ends only when the merchant records SHOPLINE's import result or error file.")}</p></div></div><Button variant="link" size="sm" asChild className="h-auto justify-start px-0 text-xs"><Link href="/admin?tab=system">{t("查看系統實況", "Review system truth")} <ArrowRight className="size-3.5" /></Link></Button></section>
      </div>
    </div>
  );
}
