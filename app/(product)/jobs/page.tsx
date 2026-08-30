"use client";

import {
  AlertTriangle,
  CheckCircle2,
  CirclePause,
  FileCheck2,
  FileSpreadsheet,
  Layers3,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const jobs = [
  { id: "import_ref_20260521", type: "Bulk Update contract profile", typeZh: "Bulk Update 規格概況", item: "500 rows · 71 columns", itemZh: "500 列 · 71 欄", state: "Reference only", stateZh: "只供參考", attempt: "1 of 1", attemptZh: "1 / 1", cost: "—", updated: "21 May 2026", updatedZh: "21 May 2026", action: "View warnings", actionZh: "查看警示" },
  { id: "batch_summary_01", type: "Enrichment batch", typeZh: "內容補全批次", item: "Missing-summary cohort", itemZh: "缺少摘要群組", state: "Awaiting operator", stateZh: "等待操作員", attempt: "Wave 0", attemptZh: "批次 0", cost: "US$0.00", updated: "Not started", updatedZh: "尚未開始", action: "Plan batch", actionZh: "規劃批次" },
  { id: "export_uat_0013", type: "Changed-row XLSX", typeZh: "已修改商品列 XLSX", item: "SKU 0013 + leading-zero Barcode", itemZh: "SKU 0013 + 前置零 Barcode", state: "UAT required", stateZh: "須進行 UAT", attempt: "0 of 1", attemptZh: "0 / 1", cost: "—", updated: "Not generated", updatedZh: "尚未產生", action: "Review gate", actionZh: "查看關卡" },
  { id: "import_proof_0013", type: "SHOPLINE manual re-import", typeZh: "SHOPLINE 手動重新匯入", item: "Controlled 1–5 product test", itemZh: "受控 1–5 件商品測試", state: "Waiting for evidence", stateZh: "等待證據", attempt: "0 of 1", attemptZh: "0 / 1", cost: "—", updated: "Not uploaded", updatedZh: "尚未上載", action: "Record result", actionZh: "記錄結果" },
];

function JobState({ state, stateZh }: { state: string; stateZh: string }) {
  const { t } = useLocale();
  const config = state === "Reference only" ? [CheckCircle2, "border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]"] : state === "UAT required" ? [AlertTriangle, "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]"] : [CirclePause, "border-[#c8ced2] bg-[#f4f5f4] text-[#4c5c68]"];
  const Icon = config[0] as typeof CheckCircle2;
  return <Badge variant="outline" className={`${config[1]} rounded-md text-[10px]`}><Icon className="size-3" />{t(stateZh, state)}</Badge>;
}

export default function JobsPage() {
  const { t } = useLocale();
  return (
    <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1480px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6"><div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#c6d1d8] bg-[#edf3f7] text-[#294e6b]">{t("營運狀態模型", "Operational state model")}</Badge><span className="text-xs text-muted-foreground">{t("匿名化範例 · 操作已停用", "Anonymised examples · actions disabled")}</span></div><h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("任務、檔案及匯入證明", "Jobs, artifacts and import proof")}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("追蹤匯入解析、人工推進 AI 批次、已產生的 XLSX 檔案，以及 SHOPLINE 接受手動重新匯入的獨立證據。", "Track import parsing, attended AI waves, generated XLSX artifacts and the separate evidence that SHOPLINE accepted a manual re-import.")}</p></div>

        <div className="mb-5 grid gap-4 md:grid-cols-4">
          <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.05)]"><FileSpreadsheet className="size-4 text-[#315f82]" /><p className="mt-3 text-lg font-bold text-[#17324d]">{t("71 欄規格", "71-column contract")}</p><p className="mt-1 text-[11px] text-muted-foreground">{t("已驗證精確雙語表頭。", "Exact bilingual headers verified.")}</p></section>
          <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.05)]"><Layers3 className="size-4 text-[#315f82]" /><p className="mt-3 text-lg font-bold text-[#17324d]">{t("人工推進批次", "Attended waves")}</p><p className="mt-1 text-[11px] text-muted-foreground">{t("設有成本門檻並由人手推進。", "Budgeted and manually advanced.")}</p></section>
          <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.05)]"><FileCheck2 className="size-4 text-[#b36a24]" /><p className="mt-3 text-lg font-bold text-[#17324d]">{t("UAT 尚未開始", "UAT not started")}</p><Progress value={0} className="mt-3 h-1.5" /><p className="mt-2 text-[10px] text-muted-foreground">{t("已記錄 0 / 1 個受控測試", "0 of 1 controlled test recorded")}</p></section>
          <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.05)]"><ShieldCheck className="size-4 text-[#2e6b58]" /><p className="mt-3 text-lg font-bold text-[#17324d]">{t("中性庫存增減值", "Neutral stock deltas")}</p><p className="mt-1 text-[11px] text-muted-foreground">{t("保留原始空白或 +0；非中性值重設為 +0。", "Original blank or +0; non-neutral values reset to +0.")}</p></section>
        </div>

        <section className="mb-5 overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="border-b p-5"><h2 className="text-base font-bold text-[#17324d]">{t("營運記錄", "Operational history")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("每項營運聲明只對應一個狀態；不會假裝發佈成功。", "One state per operational claim; no fake publish success.")}</p></div><div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>{t("任務或檔案", "Job or artifact")}</TableHead><TableHead>{t("範圍", "Scope")}</TableHead><TableHead>{t("狀態", "State")}</TableHead><TableHead>{t("嘗試", "Attempt")}</TableHead><TableHead>{t("成本", "Spend")}</TableHead><TableHead>{t("更新時間", "Updated")}</TableHead><TableHead className="text-right">{t("操作", "Action")}</TableHead></TableRow></TableHeader><TableBody>{jobs.map((job) => <TableRow key={job.id}><TableCell><p className="text-xs font-semibold">{t(job.typeZh, job.type)}</p><code className="mt-1 block font-mono text-[9px] text-muted-foreground">{job.id}</code></TableCell><TableCell className="text-xs">{t(job.itemZh, job.item)}</TableCell><TableCell><JobState state={job.state} stateZh={job.stateZh} /></TableCell><TableCell className="text-xs tabular-nums">{t(job.attemptZh, job.attempt)}</TableCell><TableCell className="text-xs tabular-nums">{job.cost}</TableCell><TableCell className="whitespace-nowrap text-xs text-muted-foreground">{t(job.updatedZh, job.updated)}</TableCell><TableCell className="text-right"><Button variant="ghost" size="sm" disabled>{t(job.actionZh, job.action)}</Button></TableCell></TableRow>)}</TableBody></Table></div></section>

        <section className="rounded-2xl border border-[#d6c39e] bg-[#faf5e9] p-5"><div className="grid gap-5 lg:grid-cols-[1fr_auto]"><div><div className="flex items-center gap-2"><AlertTriangle className="size-4 text-[#b36a24]" /><h2 className="text-sm font-bold text-[#76561e]">{t("受控 SHOPLINE 重新匯入關卡", "Controlled SHOPLINE re-import gate")}</h2></div><p className="mt-2 max-w-3xl text-[11px] leading-5 text-[#76561e]/85">{t("擴展前先測試 1–5 件商品，包括 SKU 0013、前置零 Barcode、數值價格／數量欄位、以換行分隔的分類路徑，以及不改變庫存的 +0 增減值。儲存 SHOPLINE 結果或錯誤檔案。", "Test 1–5 products before expansion. Include SKU 0013, a leading-zero Barcode, numeric price/quantity cells, newline-separated category paths and a no-op +0 stock delta. Save SHOPLINE's result or error file.")}</p></div><Button variant="outline" disabled className="self-start bg-white"><RotateCcw className="size-4" /> {t("等待執行環境證據", "Awaiting runtime evidence")}</Button></div></section>
      </div>
    </div>
  );
}
