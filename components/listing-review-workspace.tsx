"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  Check,
  CircleAlert,
  Clock3,
  FileCheck2,
  FileText,
  KeyRound,
  LockKeyhole,
  Save,
  ShieldAlert,
  Undo2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useLocale } from "@/components/locale-provider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { opakLockedColumns, opakWritableColumns } from "@/lib/opak-contract";
import { cn } from "@/lib/utils";

type FieldDraft = {
  key: (typeof opakWritableColumns)[number]["key"];
  current: string;
  proposed: string;
  confidence: number;
  source: string;
  sourceZh: string;
};

type ReviewProfile = {
  title: string;
  titleZh: string;
  sku: string;
  barcode: string;
  productId: string;
  sourceRow: number;
  sourceAge: string;
  sourceState: "Fresh sample" | "Warning sample" | "Stale sample";
  quantityRaw: string;
  regularPrice: string;
  evidenceFact: string;
  warning?: string;
  warningZh?: string;
};

const profiles: Record<string, ReviewProfile> = {
  "sample-0013": {
    title: "Estate Blanc de Blancs",
    titleZh: "莊園白中白氣泡酒",
    sku: "0013",
    barcode: "0001234567890",
    productId: "000000000000000000000013",
    sourceRow: 15,
    sourceAge: "2h sample",
    sourceState: "Fresh sample",
    quantityRaw: "6",
    regularPrice: "HK$620",
    evidenceFact: "Traditional method · Chardonnay · 750 ml",
  },
  "sample-stale-0088": {
    title: "Reserve Tawny Port 20 Years",
    titleZh: "20年珍藏茶色波特酒",
    sku: "0088",
    barcode: "PT88A01",
    productId: "000000000000000000000088",
    sourceRow: 90,
    sourceAge: "100d sample",
    sourceState: "Stale sample",
    quantityRaw: "4",
    regularPrice: "HK$780",
    evidenceFact: "Tawny Port · 20-year style statement · 750 ml",
  },
  "sample-0107": {
    title: "Organic Rosé",
    titleZh: "有機粉紅葡萄酒",
    sku: "0107",
    barcode: "4890000000107",
    productId: "000000000000000000000107",
    sourceRow: 109,
    sourceAge: "31h sample",
    sourceState: "Warning sample",
    quantityRaw: "8",
    regularPrice: "HK$260",
    evidenceFact: "Rosé · organic certification evidence linked · 750 ml",
  },
  "sample-negative-0214": {
    title: "Bordeaux Discovery Set",
    titleZh: "波爾多探索套裝",
    sku: "0214",
    barcode: "4890000000214",
    productId: "000000000000000000000214",
    sourceRow: 216,
    sourceAge: "3h sample",
    sourceState: "Fresh sample",
    quantityRaw: "-1",
    regularPrice: "HK$420",
    evidenceFact: "Mixed Bordeaux selection · set composition linked",
    warning: "Quantity is -1. Show the raw value; this content review cannot rewrite inventory.",
    warningZh: "Quantity 為 -1。須顯示原始值；此內容審閱不能重寫庫存。",
  },
  "sample-unlimited-0371": {
    title: "Vintage Sake Selection",
    titleZh: "年份清酒精選",
    sku: "0371",
    barcode: "",
    productId: "000000000000000000000371",
    sourceRow: 373,
    sourceAge: "3h sample",
    sourceState: "Fresh sample",
    quantityRaw: "無限數量",
    regularPrice: "HK$580",
    evidenceFact: "Sake selection · producer and volume evidence linked",
    warning: "Quantity is 無限數量. Preserve the raw source state; do not infer stock.",
    warningZh: "Quantity 為無限數量。須保留原始來源狀態；不可推斷庫存。",
  },
};

const defaultProfile = profiles["sample-0013"];

function makeFields(profile: ReviewProfile): FieldDraft[] {
  return [
    { key: "nameZh", current: profile.title, proposed: profile.titleZh, confidence: 96, source: "Supplier specification", sourceZh: "供應商規格" },
    { key: "summaryEn", current: "", proposed: profile.title + " with evidence-linked product facts prepared for human review.", confidence: 91, source: "Linked product evidence", sourceZh: "已連結商品證據" },
    { key: "summaryZh", current: "", proposed: profile.titleZh + "，產品資料已連結證據，並待人工審核。", confidence: 91, source: "Linked product evidence", sourceZh: "已連結商品證據" },
    { key: "seoTitleEn", current: profile.title, proposed: profile.title + " | Opak Cellar", confidence: 94, source: "SHOPLINE + brand policy", sourceZh: "SHOPLINE + 品牌政策" },
    { key: "seoTitleZh", current: profile.title, proposed: profile.titleZh + "｜Opak Cellar", confidence: 94, source: "SHOPLINE + brand policy", sourceZh: "SHOPLINE + 品牌政策" },
    { key: "seoDescriptionEn", current: profile.title, proposed: "Discover " + profile.title + " with evidence-reviewed product information.", confidence: 89, source: "Linked product evidence", sourceZh: "已連結商品證據" },
    { key: "seoDescriptionZh", current: profile.title, proposed: "探索" + profile.titleZh + "，產品資料均經證據連結及人工審核。", confidence: 89, source: "Linked product evidence", sourceZh: "已連結商品證據" },
    { key: "seoKeywords", current: profile.title, proposed: profile.title + ", " + profile.titleZh + ", Opak Cellar", confidence: 87, source: "Supported product identity", sourceZh: "有證據支持的商品身份" },
  ];
}

function makeEvidence(profile: ReviewProfile) {
  return [
    { id: "row", source: "SHOPLINE Bulk Update", sourceZh: "SHOPLINE Bulk Update", reference: "Default · row " + profile.sourceRow, referenceZh: "Default · 商品列 " + profile.sourceRow, excerpt: "Existing name, SKU " + profile.sku + ", Product ID and protected source values.", excerptZh: "現有名稱、SKU " + profile.sku + "、Product ID 及受保護來源值。", confidence: 100 },
    { id: "spec", source: "Supplier specification", sourceZh: "供應商規格", reference: "Linked evidence record", referenceZh: "已連結證據記錄", excerpt: profile.evidenceFact, excerptZh: profile.evidenceFact, confidence: 96 },
    { id: "policy", source: "Opak content policy", sourceZh: "Opak 內容政策", reference: "Field-bounded pilot", referenceZh: "欄位受控試點", excerpt: "Only supported facts may enter the eight writable content fields.", excerptZh: "只有獲證據支持的事實可寫入 8 個可修改內容欄位。", confidence: 100 },
  ];
}

function Confidence({ value }: { value: number }) {
  return <span className={cn("inline-flex items-center gap-1 text-[10px] font-semibold", value >= 90 ? "text-[#2e6b58]" : "text-[#8d4e17]")}><span className={cn("size-1.5 rounded-full", value >= 90 ? "bg-[#2e6b58]" : "bg-[#b36a24]")} />{value}%</span>;
}

export function ListingReviewWorkspace({ id }: { id: string }) {
  const { t } = useLocale();
  const profile = profiles[id] ?? defaultProfile;
  const sourceBlocked = profile.sourceState === "Stale sample";
  const fields = useMemo(() => makeFields(profile), [profile]);
  const evidence = useMemo(() => makeEvidence(profile), [profile]);
  const [selectedField, setSelectedField] = useState(fields[0].key);
  const [draftValues, setDraftValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((field) => [field.key, field.proposed])));
  const [confirmed, setConfirmed] = useState<string[]>([]);

  const changedCount = fields.filter((field) => draftValues[field.key] !== field.current).length;
  const invalidFields = fields.filter((field) => {
    const value = draftValues[field.key] ?? "";
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value)) return true;
    if ((field.key === "seoTitleEn" || field.key === "seoTitleZh") && (value.includes("\n") || value.length > 70)) return true;
    return false;
  });
  const confirmations = [
    { id: "identity", label: t("Product ID 及 SKU " + profile.sku + " 保持為精確文字值", "Product ID and SKU " + profile.sku + " remain exact text values") },
    { id: "barcode", label: profile.barcode ? t("Barcode " + profile.barcode + " 保持為文字且沒有修改", "Barcode " + profile.barcode + " remains text and unchanged") : t("空白 Barcode 須由操作員明確決定", "Blank Barcode requires an explicit operator decision") },
    { id: "stock", label: t("兩個庫存增減值保持中性：原始空白或 +0", "Both stock deltas remain neutral: original blank or +0") },
    { id: "locked", label: t("Locked 欄位保留所有原始值，包括原本空白的值", "Locked fields preserve every original value, including original blanks") },
  ];
  const localChecksComplete = confirmations.every((item) => confirmed.includes(item.id));
  const previewReady = !sourceBlocked && invalidFields.length === 0 && changedCount > 0 && localChecksComplete;

  function toggleConfirmation(item: string, checked: boolean) {
    setConfirmed((current) => checked ? Array.from(new Set([...current, item])) : current.filter((value) => value !== item));
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#f3f2ee] pb-44 lg:pb-28">
      <div className="border-b bg-white px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1640px]">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground"><Link href="/catalog" className="inline-flex items-center gap-1 hover:text-primary"><ArrowLeft className="size-3.5" /> {t("商品目錄", "Catalog")}</Link><span>/</span><span>{t("Bulk Update 審閱", "Bulk Update review")}</span><Badge variant="outline" className="ml-1 rounded-md border-[#c6d1d8] bg-[#edf3f7] text-[9px] text-[#294e6b]">{t("匿名化預覽 · 未建立版本", "Anonymised preview · not versioned")}</Badge></div>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div><div className="flex flex-wrap items-center gap-2"><h1 className="text-xl font-bold tracking-[-0.02em] text-[#17324d] sm:text-2xl">{profile.title}</h1><Badge variant="outline" className={sourceBlocked ? "border-[#e0b4ae] bg-[#fbefed] text-[#87352e]" : "border-[#b9c8d3] bg-[#edf3f7] text-[#294e6b]"}>{sourceBlocked ? <ShieldAlert className="size-3" /> : <CircleAlert className="size-3" />}{sourceBlocked ? t("範例來源已過時", "Sample source is stale") : t("8 欄預覽", "Eight-field preview")}</Badge></div><div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground"><code className="rounded bg-[#f1f2ef] px-1.5 py-0.5 font-mono">SKU {profile.sku}</code><span>·</span><span>{t("來源商品列", "source row")} {profile.sourceRow}</span><span>·</span><span>{profile.sourceAge}</span><span>·</span><span>{t("SHOPLINE 手動重新匯入", "SHOPLINE manual re-import")}</span></div></div>
            <div className="flex flex-wrap gap-2"><Button variant="outline" size="sm"><Clock3 className="size-4" /> {t("活動預覽", "Activity preview")}</Button><Button variant="outline" size="sm"><FileCheck2 className="size-4" /> {t(`本機差異 · ${changedCount} 個欄位`, `Local diff · ${changedCount} fields`)}</Button></div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1640px] gap-4 p-4 sm:p-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-8 2xl:grid-cols-[310px_minmax(560px,1fr)_360px]">
        <aside aria-labelledby="evidence-heading" className="rounded-2xl border bg-white shadow-[0_6px_24px_rgba(23,50,77,.045)]">
          <div className="border-b p-4"><div className="flex items-center justify-between"><div><h2 id="evidence-heading" className="text-sm font-bold text-[#17324d]">{t("證據及 baseline", "Evidence and baseline")}</h2><p className="mt-1 text-[10px] text-muted-foreground">{t("已連結至此匿名化商品", "Bound to this anonymised product")}</p></div><BookOpenCheck className="size-4 text-[#315f82]" /></div><Progress value={94} className="mt-4 h-1.5" /><p className="mt-2 text-[10px] text-muted-foreground">{t("3 個已連結來源 · 不會輸出商品圖片", "3 linked sources · no product-image output")}</p></div>
          <div className="space-y-2 p-3">{evidence.map((item) => <article key={item.id} className="rounded-xl border bg-[#fafaf8] p-3"><div className="flex items-start justify-between gap-2"><span><span className="block text-[11px] font-bold text-[#253441]">{t(item.sourceZh, item.source)}</span><span className="mt-0.5 block text-[9px] text-muted-foreground">{t(item.referenceZh, item.reference)}</span></span><FileText className="size-3.5 text-muted-foreground" /></div><blockquote className="mt-3 border-l-2 border-[#c8d2d9] pl-2 text-[10px] leading-4 text-muted-foreground">{t(item.excerptZh, item.excerpt)}</blockquote><div className="mt-3"><Confidence value={item.confidence} /></div></article>)}</div>
          <div className="border-t p-4"><p className="text-[10px] leading-4 text-muted-foreground">{t("酒莊、年份、ABV、容量及產區可支援文案，但不是此更新 workbook 的獨立欄位。", "Winery, vintage, ABV, volume and region may support copy, but they are not separate columns in this update workbook.")}</p></div>
        </aside>

        <section aria-labelledby="fields-heading" className="min-w-0 rounded-2xl border bg-white shadow-[0_6px_24px_rgba(23,50,77,.045)]">
          <div className="sticky top-16 z-10 border-b bg-white/96 p-4 backdrop-blur"><div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><h2 id="fields-heading" className="text-sm font-bold text-[#17324d]">{t("已批准可修改範圍", "Approved writable surface")}</h2><p className="mt-1 text-[10px] text-muted-foreground">{t("現有 SHOPLINE → 可修改本機建議 · 尚未儲存", "Current SHOPLINE → editable local proposal · not persisted")}</p></div><Badge variant="outline" className="self-start border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]">{t("71 欄中的 8 欄", "8 of 71 columns")}</Badge></div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3"><div className="rounded-xl bg-[#fafaf8] p-3"><p className="text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{t("英文名稱", "English name")}</p><p className="mt-1 truncate text-xs font-bold">{profile.title}</p><p className="mt-1 text-[9px] text-muted-foreground">{t("唯讀身份參考", "Read-only identity reference")}</p></div><div className="rounded-xl bg-[#fafaf8] p-3"><p className="text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{t("原價", "Regular price")}</p><p className="mt-1 text-xs font-bold">{profile.regularPrice}</p><p className="mt-1 text-[9px] text-muted-foreground">{t("不屬於內容範圍", "Out of content scope")}</p></div><div className="rounded-xl bg-[#fafaf8] p-3"><p className="text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{t("Quantity 原始值", "Quantity raw")}</p><p className="mt-1 font-mono text-xs font-bold">{profile.quantityRaw}</p><p className="mt-1 text-[9px] text-muted-foreground">{t("只供參考 · 絕不正規化", "Reference only · never normalised")}</p></div></div>
          </div>

          <div className="space-y-4 p-4 sm:p-5">{fields.map((field) => {
            const contract = opakWritableColumns.find((column) => column.key === field.key);
            const active = selectedField === field.key;
            const invalid = invalidFields.some((item) => item.key === field.key);
            return <article key={field.key} className={cn("rounded-2xl border p-4 transition-colors", active ? "border-[#315f82] bg-[#f7fafb] shadow-[0_0_0_1px_#315f82]" : "bg-white")} onFocus={() => setSelectedField(field.key)}>
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2"><div><label htmlFor={"field-" + field.key} className="text-xs font-bold text-[#253441]">{contract?.zh}</label><p className="mt-1 font-mono text-[9px] text-muted-foreground">{contract?.en}</p></div><div className="flex items-center gap-2"><Confidence value={field.confidence} /><Badge variant="outline" className="rounded-md text-[9px]">{t("AI 建議", "AI proposed")}</Badge></div></div>
              <div className="grid gap-3 lg:grid-cols-2"><div className="rounded-xl border border-[#e0b4ae] bg-[#fbefed] p-3"><p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#87352e]">{t("現有 SHOPLINE", "Current SHOPLINE")}</p><p className="mt-2 min-h-10 whitespace-pre-wrap text-xs leading-5 text-muted-foreground">{field.current || t("空白", "Blank")}</p></div><div className="rounded-xl border border-[#b8d0c7] bg-[#edf5f1] p-3"><p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#2e6b58]">{t("本機建議", "Local proposal")}</p><Textarea id={"field-" + field.key} value={draftValues[field.key] ?? ""} onChange={(event) => setDraftValues((current) => ({ ...current, [field.key]: event.target.value }))} aria-invalid={invalid} className={cn("mt-2 min-h-20 resize-y bg-white text-xs leading-5", invalid ? "border-[#a53e35]" : "border-[#b8d0c7]")} />{invalid ? <p className="mt-2 text-[9px] font-semibold text-[#87352e]">{t("移除控制字元；SEO 標題只可一行，且不得超過 70 個字元。", "Remove control characters; SEO titles must be one line and no more than 70 characters.")}</p> : null}</div></div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><span className="text-[10px] text-muted-foreground">{t("來源", "Source")}: {t(field.sourceZh, field.source)}</span><button onClick={() => setSelectedField(field.key)} className="text-[10px] font-semibold text-[#315f82] hover:underline">{t("查看已連結證據", "Inspect linked evidence")}</button></div>
            </article>;
          })}</div>
        </section>

        <aside className="space-y-4 lg:col-span-2 2xl:col-span-1">
          <section className="rounded-2xl border border-[#e0b4ae] bg-[#fbefed] p-5 shadow-[0_6px_24px_rgba(23,50,77,.045)]"><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{t("執行環境來源關卡", "Runtime source gate")}</p><h2 className="mt-2 text-base font-bold text-[#87352e]">{sourceBlocked ? t("被過時範例阻擋", "Blocked by stale sample") : t("未能驗證 digest", "Digest verification unavailable")}</h2></div><ShieldAlert className="size-5 text-[#a53e35]" /></div><p className="mt-2 text-[11px] leading-5 text-muted-foreground">{t("此審閱 Site 沒有 71 欄 digest、來源時間戳或不可變商品列 fingerprint，因此不能聲明此版本符合輸出資格。", "This review Site has no 71-column digest, source timestamp or immutable row fingerprint. It cannot declare this version eligible for export.")}</p></section>

          <section className="rounded-2xl border bg-white shadow-[0_6px_24px_rgba(23,50,77,.045)]"><div className="border-b p-4"><h2 className="text-sm font-bold text-[#17324d]">{t("本機審閱確認", "Local review confirmations")}</h2><p className="mt-1 text-[10px] text-muted-foreground">{t("預覽已連接執行環境必須儲存的決定", "Preview the decisions a connected runtime must persist")}</p></div><div className="space-y-3 p-4">{confirmations.map((item) => <label key={item.id} className="flex items-start gap-3 rounded-xl border bg-[#fafaf8] p-3"><Checkbox checked={confirmed.includes(item.id)} onCheckedChange={(checked) => toggleConfirmation(item.id, Boolean(checked))} className="mt-0.5" /><span className="text-[11px] leading-5">{item.label}</span></label>)}</div></section>

          {profile.warning ? <section className="rounded-2xl border border-[#d6c39e] bg-[#faf5e9] p-4"><div className="flex items-center gap-2"><AlertTriangle className="size-4 text-[#b36a24]" /><Badge variant="outline" className="border-[#d6c39e] text-[#76561e]">{t("原始資料警示", "Raw data warning")}</Badge></div><p className="mt-3 text-[10px] leading-4 text-[#76561e]/85">{t(profile.warningZh ?? profile.warning, profile.warning)}</p></section> : null}

          <section className="rounded-2xl border bg-white p-4 shadow-[0_6px_24px_rgba(23,50,77,.045)]"><div className="flex items-center justify-between"><h2 className="text-sm font-bold text-[#17324d]">{t("Locked 欄位完整性", "Locked-field integrity")}</h2><Badge variant="outline" className="border-[#d6c39e] bg-[#faf5e9] text-[#76561e]">{t(`${opakLockedColumns.length} 個受保護欄位`, `${opakLockedColumns.length} protected`)}</Badge></div><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{t("每個 locked 儲存格必須完全不變，包括保留原本空白的值。", "Each locked cell must remain exactly unchanged, including preserving a value that was originally blank.")}</p><Dialog><DialogTrigger asChild><Button variant="outline" size="sm" className="mt-4 w-full"><LockKeyhole className="size-4" /> {t("查看 locked 欄位", "View locked columns")}</Button></DialogTrigger><DialogContent className="sm:max-w-[660px]"><DialogHeader><DialogTitle>{t("SHOPLINE 參考欄位", "SHOPLINE reference fields")}</DialogTitle><DialogDescription>{t("這些欄位不屬於 AI 或人工內容修改範圍。", "These fields are outside the AI and human content-editing surface.")}</DialogDescription></DialogHeader><div className="grid gap-2 sm:grid-cols-2">{opakLockedColumns.map((column) => <div key={column} className="flex items-center gap-2 rounded-xl border bg-[#fafaf8] p-3"><LockKeyhole className="size-3.5 shrink-0 text-[#76561e]" /><code className="text-[10px]">{column}</code></div>)}</div></DialogContent></Dialog></section>

          <section className="rounded-2xl border bg-[#17324d] p-5 text-white"><KeyRound className="size-5 text-[#efc89f]" /><h2 className="mt-4 text-sm font-bold">{t("已修改商品，完整商品列", "Changed products, full rows")}</h2><p className="mt-2 text-[11px] leading-5 text-white/65">{t("輸出檔案為每件已修改商品提供完整來源商品列；只有 8 個已批准內容儲存格可與已驗證 baseline 不同。", "A delivery artifact contains a full source-derived row for each changed product. Only the eight approved content cells may differ from its validated baseline.")}</p></section>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-[61px] z-30 border-t bg-white/96 px-4 py-3 shadow-[0_-8px_28px_rgba(23,50,77,.09)] backdrop-blur lg:bottom-0 lg:left-[252px]"><div className="mx-auto flex max-w-[1640px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-2 text-[11px] text-muted-foreground"><span className="size-2 rounded-full bg-[#b36a24]" /><span>{t("本機修改尚未儲存，亦未連結執行環境版本或 hash", "Local edits are unsaved and not bound to a runtime version or hash")}</span></div><div className="flex flex-wrap gap-2"><Button variant="outline" size="sm"><Undo2 className="size-4" /> {t("要求補充資料", "Request information")}</Button><Button variant="outline" size="sm" disabled><Save className="size-4" /> {t("儲存審閱", "Save review")}</Button><Dialog><DialogTrigger asChild><Button size="sm" disabled={!previewReady} className="bg-[#17324d]">{previewReady ? <Check className="size-4" /> : <LockKeyhole className="size-4" />}{previewReady ? t("預覽審批關卡", "Preview approval gate") : t("完成本機檢查", "Complete local checks")}</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>{t("本機審閱摘要", "Local review summary")}</DialogTitle><DialogDescription>{t(`本機有 ${changedCount} 個內容欄位不同。仍須執行環境 digest、商品列 fingerprint、欄位驗證及精確版本儲存。`, `${changedCount} content fields differ locally. Runtime digest, row fingerprint, field validation and exact-version persistence are still required.`)}</DialogDescription></DialogHeader><div className="rounded-xl border bg-[#fafaf8] p-4 text-xs"><p className="font-bold">{t("只限受控 UAT", "Controlled UAT only")}</p><p className="mt-1 text-muted-foreground">{t("執行環境審批後，以 1–5 件商品 workbook 測試。已產生檔案絕不能顯示為 SHOPLINE 已確認匯入。", "After runtime approval, test a 1–5 product workbook. File generated must never be shown as SHOPLINE import confirmed.")}</p></div><DialogFooter><Button variant="outline">{t("關閉", "Close")}</Button><Button disabled>{t("執行環境審批未開放", "Runtime approval unavailable")}</Button></DialogFooter></DialogContent></Dialog></div></div></div>
    </div>
  );
}
