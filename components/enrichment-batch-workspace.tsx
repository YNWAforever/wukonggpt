"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  CirclePause,
  FileCheck2,
  Layers3,
  Play,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/components/locale-provider";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { opakLockedColumns, opakReferenceProfile } from "@/lib/opak-contract";

const cohorts = [
  { value: "summaryMissing", label: "Missing product summary", labelZh: "缺少商品摘要", count: opakReferenceProfile.missingSummaries, signal: "summaryEn + summaryZh" },
  { value: "untranslatedName", label: "Untranslated Chinese name", labelZh: "繁中名稱未本地化", count: opakReferenceProfile.untranslatedNames, signal: "nameZh" },
  { value: "untranslatedSeoTitle", label: "Untranslated Chinese SEO title", labelZh: "繁中 SEO 標題未本地化", count: opakReferenceProfile.duplicatedSeoTitles, signal: "seoTitleZh" },
  { value: "seoTitleMirrorsName", label: "SEO title mirrors product name", labelZh: "SEO 標題與商品名稱相同", count: opakReferenceProfile.seoTitleMirrorsName, signal: "seoTitleEn + seoTitleZh" },
  { value: "seoDescriptionMirrorsSeoTitle", label: "SEO description mirrors title", labelZh: "SEO 簡介與標題相同", count: opakReferenceProfile.seoDescriptionMirrorsSeoTitle, signal: "seoDescriptionEn + seoDescriptionZh" },
  { value: "keywordsMirrorName", label: "Keywords mirror product name", labelZh: "關鍵字與商品名稱相同", count: opakReferenceProfile.keywordsMirrorName, signal: "seoKeywords" },
] as const;

const waves = [
  { id: "wave-01", state: "Awaiting operator", stateZh: "等待操作員", spend: "US$0.00", result: "Not started", resultZh: "尚未開始" },
  { id: "wave-02", state: "Locked", stateZh: "已鎖定", spend: "—", result: "Operator policy: review wave 1 first", resultZh: "操作政策：先審閱 wave 1" },
  { id: "wave-03", state: "Locked", stateZh: "已鎖定", spend: "—", result: "Operator policy: review wave 2 first", resultZh: "操作政策：先審閱 wave 2" },
];

export function EnrichmentBatchWorkspace() {
  const { t } = useLocale();
  const [cohort, setCohort] = useState("summaryMissing");
  const [budget, setBudget] = useState("25");
  const [waveSize, setWaveSize] = useState("5");
  const selectedCohort = useMemo(() => cohorts.find((item) => item.value === cohort) ?? cohorts[0], [cohort]);
  const budgetNumber = Number(budget);
  const waveSizeNumber = Number(waveSize);
  const validBudget = Number.isFinite(budgetNumber) && budgetNumber > 0;
  const validWaveSize = Number.isInteger(waveSizeNumber) && waveSizeNumber >= 1 && waveSizeNumber <= 5;
  const estimatedWaves = validWaveSize ? Math.ceil(selectedCohort.count / waveSizeNumber) : 0;

  return (
    <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#b9c8d3] bg-[#edf3f7] text-[#294e6b]">{t("人工推進批次控制", "Attended batch control")}</Badge><span className="text-xs text-muted-foreground">{t("參考數量 · 此處不會啟動 AI 執行", "Reference counts · no AI run is started here")}</span></div>
            <h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("內容補全批次", "Enrichment batches")}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("選擇一個商品目錄缺口、設定成本門檻，並人手推進每批 1–5 件商品的 UAT。匯入 500 列資料不會啟動 500 個無上限 AI 執行。", "Choose one catalog gap, set a spend threshold and advance 1–5 product UAT waves manually. A 500-row import never starts 500 uncapped AI runs.")}</p>
          </div>
          <Badge variant="outline" className="self-start border-[#d6c39e] bg-[#faf5e9] text-[#76561e] xl:self-auto"><CirclePause className="size-3" /> {t("須由操作員推進", "Operator advancement required")}</Badge>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6">
            <div className="flex items-start gap-4 border-b pb-5"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf3f7] text-[#315f82]"><Layers3 className="size-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{t("批次設計", "Batch design")}</p><h2 className="mt-1 text-lg font-bold text-[#17324d]">{t("鎖定一個可量度的內容缺口", "Target one measurable content gap")}</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">{t("群組用來選擇商品。現有執行環境仍可能對全部 8 個可修改欄位提出建議，因此每個欄位均須審閱。", "The cohort selects products. The current runtime may still propose across all eight writable fields, so every field remains reviewable.")}</p></div></div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold sm:col-span-2">{t("缺口群組", "Gap cohort")}<Select value={cohort} onValueChange={setCohort}><SelectTrigger className="mt-2 h-11 w-full bg-white"><SelectValue /></SelectTrigger><SelectContent>{cohorts.map((item) => <SelectItem key={item.value} value={item.value}>{t(item.labelZh, item.label)} · {item.count} {t("列", "rows")}</SelectItem>)}</SelectContent></Select></label>
              <label className="text-xs font-semibold">{t("成本門檻 · USD", "Budget threshold · USD")}<Input value={budget} onChange={(event) => setBudget(event.target.value)} inputMode="decimal" min="0.01" step="0.01" className="mt-2" aria-invalid={!validBudget} /></label>
              <label className="text-xs font-semibold">{t("UAT 批次大小 · 1–5 個 SKU", "UAT wave size · 1–5 SKUs")}<Input value={waveSize} onChange={(event) => setWaveSize(event.target.value)} inputMode="numeric" min="1" max="5" step="1" className="mt-2" aria-invalid={!validWaveSize} /></label>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border bg-[#fafaf8] p-4"><p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("符合資格商品列", "Eligible rows")}</p><p className="mt-2 text-2xl font-bold text-[#17324d] tabular-nums">{selectedCohort.count}</p></div>
              <div className="rounded-xl border bg-[#fafaf8] p-4"><p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("預計批次數目", "Estimated waves")}</p><p className="mt-2 text-2xl font-bold text-[#17324d] tabular-nums">{estimatedWaves}</p></div>
              <div className="rounded-xl border bg-[#fafaf8] p-4"><p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{t("主要缺口訊號", "Primary gap signal")}</p><p className="mt-2 text-xs font-bold text-[#17324d]">{selectedCohort.signal}</p></div>
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#d6c39e] bg-[#faf5e9] p-4"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#76561e]" /><p className="text-[11px] leading-5 text-[#76561e]">{t(`批次不可修改 Product ID、英文商品名稱、SKU、Barcode、價格、庫存、分類、可見狀態或任何 ${opakLockedColumns.length} 個 locked 參考欄位。`, `The batch cannot touch Product ID, English product name, SKU, Barcode, prices, inventory, categories, visibility or any of the ${opakLockedColumns.length} locked reference fields.`)}</p></div>
            {!validBudget || !validWaveSize ? <p className="mt-4 text-[10px] font-semibold text-[#87352e]">{t("請輸入正數成本門檻及 1 至 5 的整數批次大小。", "Enter a positive budget and an integer wave size from 1 to 5.")}</p> : null}
            <Button disabled className="mt-5 h-11 bg-[#17324d]">{t("在產品執行環境建立批次", "Create batch in product runtime")} <ArrowRight className="size-4" /></Button>
          </section>

          <aside className="space-y-4">
            <section className="rounded-2xl border bg-[#17324d] p-5 text-white"><CircleDollarSign className="size-5 text-[#efc89f]" /><h2 className="mt-4 text-base font-bold">{t("每個批次之間檢查成本", "Budget checked between waves")}</h2><p className="mt-2 text-[11px] leading-5 text-white/65">{t("執行環境會在開始下一批前檢查門檻，但執行中的批次可能超出門檻。如需改變上限，必須建立新批次。", "The runtime checks the threshold before another wave, but an in-flight wave may overshoot it. A different cap requires a new batch.")}</p><Progress value={0} className="mt-4 h-2 bg-white/12 [&>div]:bg-[#d39a63]" /><div className="mt-2 flex justify-between text-[10px] text-white/55"><span>{t("已使用 US$0.00", "US$0.00 used")}</span><span>{t(`門檻 US$${validBudget ? budget : "—"}`, `US$${validBudget ? budget : "—"} threshold`)}</span></div></section>
            <section className="rounded-2xl border bg-white p-5"><h2 className="text-sm font-bold text-[#17324d]">{t("執行前關卡", "Pre-run gates")}</h2><ul className="mt-4 space-y-3 text-[11px] leading-5">{[
              [t("此審閱 Site 未提供來源 digest", "Source digest unavailable in this review Site"), false],
              [t("已選擇一個明確內容缺口群組", "One explicit content-gap cohort selected"), true],
              [t("正數成本及 1–5 件商品批次", "Positive budget and 1–5 product wave"), validBudget && validWaveSize],
              [t("已在執行環境檢查未解決阻擋警示", "Unresolved blocking warnings checked in runtime"), false],
            ].map(([item, ready]) => <li key={String(item)} className="flex items-center gap-2"><span className={`grid size-5 place-items-center rounded-full ${ready ? "bg-[#edf5f1] text-[#2e6b58]" : "bg-[#faf5e9] text-[#76561e]"}`}>{ready ? <CheckCircle2 className="size-3" /> : <CirclePause className="size-3" />}</span>{String(item)}</li>)}</ul></section>
          </aside>
        </div>

        <section className="mt-5 overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]">
          <div className="border-b p-5"><h2 className="text-base font-bold text-[#17324d]">{t("批次控制", "Wave controls")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("先審閱上一批是 Opak 的營運政策；執行環境強制檢查仍屬正式環境強化項目。", "Prior-wave review is an Opak operating policy; runtime enforcement remains a production hardening item.")}</p></div>
          <div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>{t("批次", "Wave")}</TableHead><TableHead>{t("範圍", "Scope")}</TableHead><TableHead>{t("狀態", "State")}</TableHead><TableHead>{t("成本", "Spend")}</TableHead><TableHead>{t("結果", "Result")}</TableHead><TableHead className="text-right">{t("操作", "Action")}</TableHead></TableRow></TableHeader><TableBody>{waves.map((wave, index) => <TableRow key={wave.id}><TableCell><code className="font-mono text-[10px]">{wave.id}</code></TableCell><TableCell className="text-xs">{validWaveSize ? waveSizeNumber : "—"} SKU</TableCell><TableCell><Badge variant="outline" className={index === 0 ? "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]" : "border-[#c8ced2] bg-[#f4f5f4] text-[#4c5c68]"}>{t(wave.stateZh, wave.state)}</Badge></TableCell><TableCell className="text-xs tabular-nums">{wave.spend}</TableCell><TableCell className="text-xs text-muted-foreground">{t(wave.resultZh, wave.result)}</TableCell><TableCell className="text-right"><Button variant="outline" size="sm" disabled><Play className="size-3.5" /> {t("推進", "Advance")}</Button></TableCell></TableRow>)}</TableBody></Table></div>
          <div className="flex items-start gap-3 border-t bg-[#fafaf8] p-4"><FileCheck2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><p className="text-[10px] leading-4 text-muted-foreground">{t("成功產生的內容仍須進入人工審閱。批次完成不代表內容已批准，亦不會產生 SHOPLINE 檔案。", "Succeeded generations still enter human review. Batch completion does not approve content or generate a SHOPLINE file.")}</p></div>
        </section>
      </div>
    </div>
  );
}
