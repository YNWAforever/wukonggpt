"use client";

import {
  AlertTriangle,
  CircleDashed,
  FileCheck2,
  Languages,
  PencilLine,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/components/locale-provider";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { opakBulkUpdateContract, opakReferenceProfile } from "@/lib/opak-contract";

const cohorts = [
  { issue: "Chinese name equals English", issueZh: "繁中名稱與英文相同", affected: opakReferenceProfile.untranslatedNames, rate: "99.8%", target: "nameZh", gate: "Human identity check", gateZh: "人工核對商品身份" },
  { issue: "Product summary missing", issueZh: "缺少商品摘要", affected: opakReferenceProfile.missingSummaries, rate: "97.8%", target: "summaryEn + summaryZh", gate: "Evidence required", gateZh: "必須提供證據" },
  { issue: "Chinese SEO title not localised", issueZh: "繁中 SEO 標題未本地化", affected: opakReferenceProfile.duplicatedSeoTitles, rate: "97.4%", target: "seoTitleZh", gate: "Title length check", gateZh: "檢查標題長度" },
  { issue: "SEO title mirrors product name", issueZh: "SEO 標題與商品名稱相同", affected: opakReferenceProfile.seoTitleMirrorsName, rate: "78.4%", target: "seoTitleEn + seoTitleZh", gate: "No unsupported claims", gateZh: "不可加入無證據聲稱" },
  { issue: "SEO description mirrors title", issueZh: "SEO 簡介與標題相同", affected: opakReferenceProfile.seoDescriptionMirrorsSeoTitle, rate: "81.4%", target: "seoDescriptionEn + ZH", gate: "Evidence-linked copy", gateZh: "文案須連結證據" },
  { issue: "Keywords mirror product name", issueZh: "關鍵字與商品名稱相同", affected: opakReferenceProfile.keywordsMirrorName, rate: "95.6%", target: "seoKeywords", gate: "Supported concepts only", gateZh: "只可使用有證據概念" },
];

export default function QualityPage() {
  const { t } = useLocale();
  return (
    <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1480px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6"><div className="mb-3 flex flex-wrap items-center gap-2"><Badge variant="outline" className="border-[#c6d1d8] bg-[#edf3f7] text-[#294e6b]">{t("Opak 參考概況", "Opak reference profile")}</Badge><span className="text-xs text-muted-foreground">{t("500 列 workbook", "500-row workbook")} · {opakBulkUpdateContract.sourceDate} · {t("非即時資料", "not live")}</span></div><h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("商品目錄品質及 AI 控制", "Catalog quality and AI controls")}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("按群組量度可修正的商品目錄缺口、證據覆蓋率、人工修訂及成本，而不是通用模型排行榜。", "Measure fixable catalog gaps, evidence coverage, human correction and spend by cohort—not a generic model leaderboard.")}</p></div>

        <section aria-label={t("商品目錄品質摘要", "Catalog quality summary")} className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            [Languages, t("本地化缺口", "Localisation gap"), "499", t("名稱須審閱", "Names need review"), 99.8],
            [FileCheck2, t("摘要缺口", "Summary gap"), "489", t("缺少雙語摘要", "Missing bilingual summary"), 97.8],
            [AlertTriangle, t("參考資料警示", "Reference flags"), "7", t("5 筆庫存 · 2 筆分類", "5 inventory · 2 category"), 1.4],
            [PencilLine, t("Variant 證據", "Variant evidence"), "0", t("Variant 支援尚未驗證", "Variant support unvalidated"), 0],
          ].map(([Icon, label, value, note, progress]) => { const ItemIcon = Icon as typeof Languages; return <article key={String(label)} className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.05)]"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{String(label)}</p><p className="mt-2 text-2xl font-bold tracking-[-0.04em] text-[#17324d] tabular-nums">{String(value)}</p></div><ItemIcon className="size-4 text-[#315f82]" /></div><Progress value={Number(progress)} className="mt-4 h-1.5" /><p className="mt-2 text-[10px] text-muted-foreground">{String(note)}</p></article>; })}
        </section>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <section className="overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]"><div className="border-b p-5"><h2 className="text-base font-bold text-[#17324d]">{t("可選內容補全群組", "Selectable enrichment cohorts")}</h2><p className="mt-1 text-[11px] text-muted-foreground">{t("群組用來選擇受影響商品；現有 pipeline 可能對全部 8 個欄位提出建議，各欄位仍須獨立審閱。", "The cohort selects affected products; the current pipeline may propose across all eight fields, which remain individually reviewable.")}</p></div><div className="overflow-x-auto"><Table><TableHeader><TableRow className="bg-[#fafaf8]"><TableHead>{t("品質訊號", "Quality signal")}</TableHead><TableHead>{t("受影響", "Affected")}</TableHead><TableHead>{t("比率", "Rate")}</TableHead><TableHead>{t("主要訊號", "Primary signal")}</TableHead><TableHead>{t("審閱關卡", "Review gate")}</TableHead></TableRow></TableHeader><TableBody>{cohorts.map((cohort) => <TableRow key={cohort.issue}><TableCell className="min-w-[230px] text-xs font-semibold">{t(cohort.issueZh, cohort.issue)}</TableCell><TableCell className="text-xs tabular-nums">{cohort.affected}</TableCell><TableCell className="text-xs tabular-nums">{cohort.rate}</TableCell><TableCell><code className="text-[10px]">{cohort.target}</code></TableCell><TableCell className="min-w-[180px] text-[11px] text-muted-foreground">{t(cohort.gateZh, cohort.gate)}</TableCell></TableRow>)}</TableBody></Table></div></section>

          <aside className="space-y-4">
            <section className="rounded-2xl border bg-[#17324d] p-5 text-white"><ShieldCheck className="size-5 text-[#efc89f]" /><h2 className="mt-4 text-base font-bold">{t("受保護事實不進入批次", "Protected facts stay outside the batch")}</h2><p className="mt-2 text-xs leading-5 text-white/65">{t("價格、成本、Product ID、SKU、Barcode、庫存、分類、可見狀態及物流資料，絕不由內容品質群組推斷。", "Price, cost, Product ID, SKU, Barcode, inventory, categories, visibility and logistics are never inferred from a content-quality cohort.")}</p><div className="mt-4 rounded-xl bg-white/8 p-3"><p className="text-[10px] uppercase tracking-[0.12em] text-white/50">{t("輸出規則", "Export rule")}</p><p className="mt-1 text-sm font-bold">{t("完整來源商品列 · 只容許已批准欄位有差異", "Full source-derived row · only approved cells may differ")}</p></div></section>
            <section className="rounded-2xl border bg-white p-5"><div className="flex items-center gap-2"><CircleDashed className="size-4 text-[#315f82]" /><h2 className="text-sm font-bold">{t("仍需建立的指標", "Metrics still needed")}</h2></div><ul className="mt-3 space-y-2 text-[11px] leading-5 text-muted-foreground"><li>• {t("每個已批准 SKU 及群組的成本", "Cost per approved SKU and cohort")}</li><li>• {t("首次審批通過率", "First-pass approval rate")}</li><li>• {t("各欄位人工修改幅度", "Human edit distance by field")}</li><li>• {t("SHOPLINE 重新匯入接受率", "SHOPLINE re-import acceptance rate")}</li></ul><p className="mt-3 text-[10px] text-muted-foreground">{t("此審閱 Site 不會虛構即時數字。", "No live figures are invented in this review Site.")}</p></section>
          </aside>
        </div>
      </div>
    </div>
  );
}
