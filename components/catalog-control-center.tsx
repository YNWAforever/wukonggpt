"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  FileSpreadsheet,
  Filter,
  KeyRound,
  LockKeyhole,
  Search,
  ShieldAlert,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/components/locale-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  opakBulkUpdateContract,
  opakLockedColumns,
  opakReferenceProfile,
  opakWritableColumns,
} from "@/lib/opak-contract";

type Freshness = "Fresh" | "Warning" | "Stale";
type Workflow = "Needs enrichment" | "Ready for review" | "Data warning" | "Approved for XLSX" | "Blocked";

type CatalogRecord = {
  id: string;
  title: string;
  sku: string;
  barcode: string;
  remoteId: string;
  sourceRow: number;
  sourceAge: string;
  freshness: Freshness;
  workflow: Workflow;
  gaps: string[];
  warnings: number;
  quantityRaw: string;
  changedFields: number;
};

const records: CatalogRecord[] = [
  { id: "sample-0013", title: "Estate Blanc de Blancs", sku: "0013", barcode: "0001234567890", remoteId: "000000000000000000000013", sourceRow: 15, sourceAge: "2h", freshness: "Fresh", workflow: "Ready for review", gaps: ["Summary", "ZH name"], warnings: 0, quantityRaw: "6", changedFields: 5 },
  { id: "sample-0042", title: "Single Vineyard Riesling", sku: "0042", barcode: "4890000000042", remoteId: "000000000000000000000042", sourceRow: 44, sourceAge: "2h", freshness: "Fresh", workflow: "Needs enrichment", gaps: ["Summary", "ZH name", "SEO"], warnings: 0, quantityRaw: "12", changedFields: 0 },
  { id: "sample-stale-0088", title: "Reserve Tawny Port 20 Years", sku: "0088", barcode: "PT88A01", remoteId: "000000000000000000000088", sourceRow: 90, sourceAge: "100d", freshness: "Stale", workflow: "Blocked", gaps: ["ZH name", "SEO"], warnings: 0, quantityRaw: "4", changedFields: 4 },
  { id: "sample-0107", title: "Organic Rosé", sku: "0107", barcode: "4890000000107", remoteId: "000000000000000000000107", sourceRow: 109, sourceAge: "31h", freshness: "Warning", workflow: "Ready for review", gaps: ["Summary"], warnings: 0, quantityRaw: "8", changedFields: 2 },
  { id: "sample-negative-0214", title: "Bordeaux Discovery Set", sku: "0214", barcode: "4890000000214", remoteId: "000000000000000000000214", sourceRow: 216, sourceAge: "3h", freshness: "Fresh", workflow: "Data warning", gaps: ["SEO"], warnings: 1, quantityRaw: "-1", changedFields: 1 },
  { id: "sample-unlimited-0371", title: "Vintage Sake Selection", sku: "0371", barcode: "", remoteId: "000000000000000000000371", sourceRow: 373, sourceAge: "3h", freshness: "Fresh", workflow: "Approved for XLSX", gaps: [], warnings: 1, quantityRaw: "無限數量", changedFields: 6 },
];

const workflowStyles: Record<Workflow, string> = {
  "Needs enrichment": "border-[#c8ced2] bg-[#f4f5f4] text-[#4c5c68]",
  "Ready for review": "border-[#b9c8d3] bg-[#edf3f7] text-[#294e6b]",
  "Data warning": "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]",
  "Approved for XLSX": "border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]",
  Blocked: "border-[#e0b4ae] bg-[#fbefed] text-[#87352e]",
};

function WorkflowBadge({ workflow }: { workflow: Workflow }) {
  const { t } = useLocale();
  const Icon = workflow === "Approved for XLSX" ? CheckCircle2 : workflow === "Blocked" ? ShieldAlert : CircleAlert;
  const labels: Record<Workflow, string> = {
    "Needs enrichment": "待內容補全",
    "Ready for review": "可供審閱",
    "Data warning": "資料警示",
    "Approved for XLSX": "已批准產生 XLSX",
    Blocked: "已阻擋",
  };
  return <Badge variant="outline" className={`${workflowStyles[workflow]} rounded-md px-2 py-1 text-[10px]`}><Icon className="size-3" />{t(labels[workflow], workflow)}</Badge>;
}

function FreshnessBadge({ freshness, age }: { freshness: Freshness; age: string }) {
  const { t } = useLocale();
  const styles = freshness === "Fresh" ? "border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]" : freshness === "Warning" ? "border-[#d6c39e] bg-[#faf5e9] text-[#76561e]" : "border-[#e0b4ae] bg-[#fbefed] text-[#87352e]";
  const labels: Record<Freshness, string> = { Fresh: "最新", Warning: "需注意", Stale: "已過時" };
  return <Badge variant="outline" className={`${styles} rounded-md text-[9px]`}>{t(labels[freshness], freshness)} · {age}</Badge>;
}

export function CatalogControlCenter() {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [workflow, setWorkflow] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [openRecord, setOpenRecord] = useState<CatalogRecord | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return records.filter((record) => {
      const matchesQuery = !normalized || [record.title, record.sku, record.barcode, record.remoteId].some((value) => value.toLowerCase().includes(normalized));
      return matchesQuery && (workflow === "all" || record.workflow === workflow);
    });
  }, [query, workflow]);

  const eligible = filtered.filter((record) => record.freshness === "Fresh" && record.warnings === 0 && record.workflow !== "Blocked");
  const allSelected = eligible.length > 0 && eligible.every((record) => selected.includes(record.id));
  const gapLabel = (gap: string) => ({ Summary: t("摘要", "Summary"), "ZH name": t("繁中名稱", "ZH name"), SEO: "SEO" })[gap] ?? gap;

  function toggleAll(checked: boolean) {
    setSelected(checked ? Array.from(new Set([...selected, ...eligible.map((record) => record.id)])) : selected.filter((id) => !eligible.some((record) => record.id === id)));
  }

  function toggleOne(id: string, checked: boolean) {
    const record = records.find((item) => item.id === id);
    if (!record || record.freshness !== "Fresh" || record.warnings > 0 || record.workflow === "Blocked") return;
    setSelected((current) => checked ? [...current, id] : current.filter((item) => item !== id));
  }

  return (
    <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1540px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]">{t("Opak 規格參考", "Opak contract reference")}</Badge>
              <span className="text-xs text-muted-foreground">{t("彙總日期", "Aggregates from")} {opakBulkUpdateContract.sourceDate} · {t("以下為匿名化範例商品列", "anonymised sample rows below")}</span>
            </div>
            <h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">{t("SHOPLINE 商品目錄控制台", "SHOPLINE catalog control")}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t("優先處理內容缺口，同時清楚顯示來源新鮮度、Product ID 完整性及 8 個輸出欄位的界線。", "Prioritise content gaps while keeping source freshness, Product ID integrity and the eight-field export boundary visible.")}</p>
          </div>
          <Button asChild className="h-11 self-start bg-[#b36a24] text-white hover:bg-[#8d4e17] xl:self-auto"><Link href="/listings/new"><FileSpreadsheet className="size-4" /> {t("匯入最新更新表", "Import fresh update form")}</Link></Button>
        </div>

        <section aria-label={t("Opak 商品目錄參考概況", "Opak catalog reference profile")} className="mb-5 grid overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.05)] sm:grid-cols-2 xl:grid-cols-6">
          {[
            [t("現有商品", "Existing products"), String(opakBulkUpdateContract.productRows), t("唯一 ID 及 SKU", "Unique IDs + SKUs")],
            [t("繁中名稱缺口", "ZH name gaps"), String(opakReferenceProfile.untranslatedNames), t("中英文名稱相同", "EN and ZH identical")],
            [t("缺少摘要", "Missing summaries"), String(opakReferenceProfile.missingSummaries), t("主要群組", "Primary cohort")],
            [t("商品列警示", "Row warnings"), String(opakBulkUpdateContract.warnings), t("4 筆負數 · 1 筆無限數量 · 2 筆分類", "4 negative · 1 unlimited · 2 category")],
            [t("Locked 欄位", "Locked fields"), String(opakBulkUpdateContract.lockedFields), t("一律保留", "Always preserved")],
            [t("Variant 商品列", "Variant rows"), String(opakReferenceProfile.variantRows), t("尚未驗證", "Not validated")],
          ].map(([label, value, note], index) => (
            <div key={label} className={`p-4 sm:p-5 ${index > 0 ? "border-t sm:border-t-0 sm:border-l" : ""}`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{label}</p>
              <p className="mt-2 text-2xl font-bold tracking-[-0.04em] text-[#17324d] tabular-nums">{value}</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{note}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="catalog-table-title" className="overflow-hidden rounded-2xl border bg-white shadow-[0_8px_30px_rgba(23,50,77,.055)]">
          <div className="border-b p-4 sm:p-5">
            <div className="mb-4">
              <h2 id="catalog-table-title" className="text-base font-bold text-[#17324d]">{t("已匯入商品及更新準備度", "Imported products and update readiness")}</h2>
              <p className="mt-1 text-[11px] text-muted-foreground">{t(`顯示 ${filtered.length} / ${records.length} 筆匿名化記錄；正式環境須按工作台範圍分頁。`, `Showing ${filtered.length} of ${records.length} anonymised records; production requires workspace-scoped pagination.`)}</p>
            </div>
            <div className="grid gap-2 lg:grid-cols-[minmax(240px,1fr)_230px_auto]">
              <label className="relative"><span className="sr-only">{t("搜尋商品目錄", "Search catalog")}</span><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 bg-[#fafaf8] pl-9" placeholder={t("搜尋名稱、0013、Barcode 或 Product ID", "Search title, 0013, Barcode or Product ID")} /></label>
              <Select value={workflow} onValueChange={setWorkflow}><SelectTrigger className="h-10 w-full bg-white" aria-label={t("按流程篩選", "Filter by workflow")}><Filter className="size-4" /><SelectValue placeholder={t("所有狀態", "All states")} /></SelectTrigger><SelectContent><SelectItem value="all">{t("所有更新狀態", "All update states")}</SelectItem>{Object.keys(workflowStyles).map((item) => <SelectItem value={item} key={item}>{t(({ "Needs enrichment": "待內容補全", "Ready for review": "可供審閱", "Data warning": "資料警示", "Approved for XLSX": "已批准產生 XLSX", Blocked: "已阻擋" } as Record<string, string>)[item], item)}</SelectItem>)}</SelectContent></Select>
              <Button variant="outline" className="h-10" onClick={() => { setQuery(""); setWorkflow("all"); }}>{t("重設篩選", "Reset filters")}</Button>
            </div>
          </div>

          {selected.length > 0 ? (
            <div className="flex flex-col gap-3 border-b border-[#c8d5dd] bg-[#edf3f7] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold text-[#294e6b]">{t(`已選取 ${selected.length} 件匿名化商品`, `${selected.length} anonymised item${selected.length > 1 ? "s" : ""} selected`)}</p>
              <div className="flex flex-wrap gap-2"><Button variant="outline" size="sm" asChild><Link href="/batches">{t("開啟群組規劃", "Open cohort planner")}</Link></Button><Button variant="outline" size="sm" disabled title={t("選取項目不會傳送至執行環境", "Selection is not passed to the runtime")}>{t("只供預覽選取項目", "Selection preview only")}</Button><Button variant="ghost" size="sm" onClick={() => setSelected([])}>{t("清除", "Clear")}</Button></div>
            </div>
          ) : null}

          <div className="hidden overflow-x-auto md:block">
            <Table>
              <TableHeader><TableRow className="bg-[#fafaf8] hover:bg-[#fafaf8]"><TableHead className="w-12"><Checkbox checked={allSelected} onCheckedChange={(checked) => toggleAll(Boolean(checked))} aria-label={t("選取所有可見商品列", "Select all visible rows")} /></TableHead><TableHead className="min-w-[250px]">{t("商品識別資料", "Product identity")}</TableHead><TableHead>{t("來源", "Source")}</TableHead><TableHead>{t("流程", "Workflow")}</TableHead><TableHead>{t("內容缺口", "Content gaps")}</TableHead><TableHead>{t("警示", "Warnings")}</TableHead><TableHead>{t("AI 修改", "AI changes")}</TableHead><TableHead className="text-right">{t("下一步", "Next action")}</TableHead></TableRow></TableHeader>
              <TableBody>{filtered.map((record) => (
                <TableRow key={record.id} className="group">
                  <TableCell><Checkbox checked={selected.includes(record.id)} disabled={record.freshness !== "Fresh" || record.warnings > 0 || record.workflow === "Blocked"} onCheckedChange={(checked) => toggleOne(record.id, Boolean(checked))} aria-label={t(`選取 ${record.title}`, `Select ${record.title}`)} /></TableCell>
                  <TableCell><button onClick={() => setOpenRecord(record)} className="max-w-[320px] text-left"><span className="block truncate text-sm font-bold text-[#182432] group-hover:text-[#315f82]">{record.title}</span><span className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground"><code className="rounded bg-[#f1f2ef] px-1.5 py-0.5 font-mono">{record.sku}</code><span>·</span><span>{t("商品列", "row")} {record.sourceRow}</span></span></button></TableCell>
                  <TableCell><FreshnessBadge freshness={record.freshness} age={record.sourceAge} /></TableCell>
                  <TableCell><WorkflowBadge workflow={record.workflow} /></TableCell>
                  <TableCell><div className="flex max-w-[220px] flex-wrap gap-1">{record.gaps.length ? record.gaps.map((gap) => <Badge key={gap} variant="outline" className="rounded-md bg-[#fafaf8] text-[9px]">{gapLabel(gap)}</Badge>) : <span className="text-xs text-muted-foreground">{t("沒有", "None")}</span>}</div></TableCell>
                  <TableCell>{record.warnings ? <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8d4e17]"><AlertTriangle className="size-3.5" />{record.warnings}</span> : <span className="text-xs text-muted-foreground">{t("沒有", "None")}</span>}</TableCell>
                  <TableCell className="text-xs tabular-nums">{record.changedFields}</TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm" asChild={record.workflow !== "Needs enrichment"} onClick={record.workflow === "Needs enrichment" ? () => setOpenRecord(record) : undefined}>{record.workflow === "Needs enrichment" ? <span>{t("查看", "Inspect")} <ArrowRight className="size-3.5" /></span> : <a href={`/listings/${record.id}`}>{t("開啟審閱", "Open review")} <ArrowRight className="size-3.5" /></a>}</Button></TableCell>
                </TableRow>
              ))}</TableBody>
            </Table>
          </div>

          <div className="divide-y md:hidden">{filtered.map((record) => (
            <article key={record.id} className="p-4"><div className="flex items-start gap-3"><Checkbox checked={selected.includes(record.id)} disabled={record.freshness !== "Fresh" || record.warnings > 0 || record.workflow === "Blocked"} onCheckedChange={(checked) => toggleOne(record.id, Boolean(checked))} aria-label={t(`選取 ${record.title}`, `Select ${record.title}`)} className="mt-1" /><div className="min-w-0 flex-1"><button onClick={() => setOpenRecord(record)} className="w-full text-left"><h3 className="truncate text-sm font-bold">{record.title}</h3><code className="mt-1 block font-mono text-[10px] text-muted-foreground">{record.sku} · {t("商品列", "row")} {record.sourceRow}</code></button><div className="mt-3 flex flex-wrap items-center gap-2"><WorkflowBadge workflow={record.workflow} /><FreshnessBadge freshness={record.freshness} age={record.sourceAge} /></div><Button variant="ghost" size="sm" onClick={() => setOpenRecord(record)} className="mt-3 px-0">{t("詳情", "Details")} <ArrowRight className="size-3.5" /></Button></div></div></article>
          ))}</div>

          {filtered.length === 0 ? <div className="grid min-h-56 place-items-center px-6 py-12 text-center"><div><Search className="mx-auto size-6 text-muted-foreground" /><h3 className="mt-3 text-sm font-bold">{t("找不到相符商品", "No matching products")}</h3><p className="mt-1 text-xs text-muted-foreground">{t("請調整搜尋或流程篩選條件。", "Adjust the search or workflow filter.")}</p></div></div> : null}
          <div className="flex flex-col gap-3 border-t bg-[#fafaf8] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-[11px] text-muted-foreground">{t("匿名化範例頁 · 真實商品目錄仍由伺服器分頁。", "Anonymised sample page · real catalog remains server-paginated.")}</p><div className="flex items-center gap-2"><Button variant="outline" size="icon-sm" disabled aria-label={t("上一頁", "Previous page")}><ChevronLeft className="size-4" /></Button><span className="text-xs font-semibold">1</span><Button variant="outline" size="icon-sm" disabled aria-label={t("下一頁", "Next page")}><ChevronRight className="size-4" /></Button></div></div>
        </section>
      </div>

      <Sheet open={Boolean(openRecord)} onOpenChange={(open) => !open && setOpenRecord(null)}>
        <SheetContent className="w-[94vw] overflow-y-auto sm:max-w-[560px]">
          {openRecord ? <>
            <SheetHeader className="border-b p-6 pr-12"><div className="mb-2 flex flex-wrap gap-2"><WorkflowBadge workflow={openRecord.workflow} /><FreshnessBadge freshness={openRecord.freshness} age={openRecord.sourceAge} /></div><SheetTitle className="text-xl text-[#17324d]">{openRecord.title}</SheetTitle><SheetDescription><code className="font-mono text-[11px]">SKU {openRecord.sku} · {t("來源商品列", "source row")} {openRecord.sourceRow}</code></SheetDescription></SheetHeader>
            <div className="space-y-6 p-6">
              <section><h3 className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{t("不可變識別資料", "Immutable identity")}</h3><dl className="mt-3 grid grid-cols-[130px_1fr] gap-y-2 text-xs"><dt className="text-muted-foreground">Product ID</dt><dd><code className="break-all font-mono">{openRecord.remoteId}</code></dd><dt className="text-muted-foreground">SKU</dt><dd><code className="font-mono">{openRecord.sku}</code> <span className="text-muted-foreground">· {t("文字", "text")}</span></dd><dt className="text-muted-foreground">Barcode</dt><dd><code className="font-mono">{openRecord.barcode || t("空白 · 須確認", "Blank · confirmation required")}</code></dd><dt className="text-muted-foreground">{t("Quantity 原始值", "Quantity raw")}</dt><dd><code className="font-mono">{openRecord.quantityRaw}</code></dd></dl></section>
              <section className={`rounded-xl border p-4 ${openRecord.freshness === "Stale" ? "border-[#e0b4ae] bg-[#fbefed]" : "bg-[#fafaf8]"}`}><h3 className="text-xs font-bold text-[#17324d]">{t("來源完整性", "Source integrity")}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{openRecord.freshness === "Stale" ? t("正式輸出已被阻擋。使用已儲存商品列前，請重新匯入最新 SHOPLINE workbook。", "Production export is blocked. Re-import a fresh SHOPLINE workbook before using the stored row.") : t("表頭規格及來源連結顯示為有效；輸出前仍須由執行環境驗證 digest。", "Header contract and source linkage are represented as valid; runtime digest verification is still required before export.")}</p></section>
              <section><h3 className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{t("更新界線", "Update boundary")}</h3><div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[#b8d0c7] bg-[#edf5f1] p-4"><KeyRound className="size-4 text-[#2e6b58]" /><p className="mt-2 text-xs font-bold">{t(`${opakWritableColumns.length} 個內容欄位`, `${opakWritableColumns.length} content fields`)}</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">{t("AI 可提出建議；人手審批實際差異。", "AI may propose; humans approve the exact diff.")}</p></div><div className="rounded-xl border border-[#d6c39e] bg-[#faf5e9] p-4"><LockKeyhole className="size-4 text-[#76561e]" /><p className="mt-2 text-xs font-bold">{t(`${opakLockedColumns.length} 個參考欄位`, `${opakLockedColumns.length} reference fields`)}</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">{t("逐字帶入，絕不重新產生。", "Echoed verbatim and never regenerated.")}</p></div></div></section>
              <div className="flex flex-col gap-2 sm:flex-row"><Button asChild={openRecord.workflow !== "Needs enrichment"} className="flex-1 bg-[#17324d]">{openRecord.workflow === "Needs enrichment" ? <span>{t("加入批次", "Include in batch")} <ArrowRight className="size-4" /></span> : <a href={`/listings/${openRecord.id}`}>{t("開啟欄位差異", "Open field diff")} <ArrowRight className="size-4" /></a>}</Button><Button variant="outline" asChild><Link href="/batches">{t("批次控制", "Batch controls")}</Link></Button></div>
              <p className="text-[10px] leading-4 text-muted-foreground">{t("只供審閱的 prototype；此處不會建立商品目錄列、審批或 SHOPLINE 檔案。", "Review prototype only. No catalog row, approval or SHOPLINE file is created here.")}</p>
            </div>
          </> : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
