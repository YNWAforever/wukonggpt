"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Ban,
  CircleDashed,
  FileImage,
  FileSpreadsheet,
  FileWarning,
  Link2,
  LockKeyhole,
  RefreshCcw,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/components/locale-provider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  opakBulkUpdateContract,
  opakLockedColumns,
  opakReferenceProfile,
  opakWorkflowRules,
  opakWritableColumns,
} from "@/lib/opak-contract";

function LocalFile({ file, onRemove }: { file: File; onRemove: () => void }) {
  const { t } = useLocale();
  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl border bg-[#fafaf8] p-3" aria-live="polite">
      <span className="grid size-9 place-items-center rounded-lg bg-white text-[#315f82]">
        <FileSpreadsheet className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-semibold">{file.name}</span>
        <span className="block text-[10px] text-muted-foreground">
          {(file.size / 1024 / 1024).toFixed(2)} MiB · {t("已在本機選取，尚未解析", "selected locally, not parsed")}
        </span>
      </span>
      <Button variant="ghost" size="icon-sm" onClick={onRemove} aria-label={t(`移除 ${file.name}`, `Remove ${file.name}`)}>
        <X className="size-4" />
      </Button>
    </div>
  );
}

export function IntakeWorkspace() {
  const { t } = useLocale();
  const bulkInputRef = useRef<HTMLInputElement>(null);
  const evidenceInputRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState("bulk");
  const [bulkFile, setBulkFile] = useState<File | null>(null);
  const [bulkError, setBulkError] = useState("");
  const [evidenceFiles, setEvidenceFiles] = useState<File[]>([]);

  function chooseBulkFile(file: File | null) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      setBulkFile(null);
      setBulkError(t("請選擇 .xlsx SHOPLINE Bulk Update workbook。", "Choose an .xlsx SHOPLINE Bulk Update workbook."));
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setBulkFile(null);
      setBulkError(t("Workbook 超出執行環境的 4 MiB 上限。", "Workbook exceeds the 4 MiB runtime limit."));
      return;
    }
    setBulkFile(file);
    setBulkError("");
  }

  function addEvidenceFiles(list: FileList | null) {
    if (!list) return;
    setEvidenceFiles((current) => [...current, ...Array.from(list)].slice(0, 11));
  }

  return (
    <div className="subtle-grid min-h-[calc(100vh-4rem)] pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="border-[#b8d0c7] bg-[#edf5f1] text-[#2e6b58]">
              {t("規格已確認", "Contract confirmed")} · {opakBulkUpdateContract.specVersion}
            </Badge>
            <span className="text-xs text-muted-foreground">{t("審閱 Site · 不會傳送檔案", "Review Site · no file is transmitted")}</span>
          </div>
          <h1 className="text-[28px] font-bold tracking-[-0.035em] text-[#17324d] sm:text-[34px]">
            {t("SHOPLINE 商品目錄匯入", "SHOPLINE catalog intake")}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            {t("先從正確檔案開始。Opak 的 71 欄 workbook 只更新 SHOPLINE 現有商品；不能建立新商品，亦不包含圖片。", "Start with the correct artifact. Opak's 71-column workbook updates products already in SHOPLINE; it does not create products or carry images.")}
          </p>
        </div>

        <div className="mb-5 grid gap-3 md:grid-cols-3">
          {[
            [FileSpreadsheet, t("現有商品", "Existing products"), t("Bulk Update · 主要流程", "Bulk Update · primary flow"), "bulk", t("已確認", "Confirmed")],
            [FileImage, t("補充證據", "Supporting evidence"), t("連結至已匯入商品", "Attach to an imported product"), "evidence", t("試點", "Pilot")],
            [Ban, t("新商品", "New products"), t("須使用獨立 Create template", "Separate create template required"), "create", t("已阻擋", "Blocked")],
          ].map(([Icon, title, note, value, status]) => {
            const ItemIcon = Icon as typeof FileSpreadsheet;
            const active = tab === value;
            return (
              <button
                key={String(value)}
                onClick={() => setTab(String(value))}
                className={`min-h-28 rounded-2xl border p-4 text-left transition-colors ${
                  active
                    ? "border-[#315f82] bg-[#edf3f7] shadow-[inset_0_0_0_1px_#315f82]"
                    : "bg-white hover:border-[#aebcc5]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <ItemIcon className={`size-5 ${active ? "text-[#315f82]" : "text-muted-foreground"}`} />
                  <Badge variant="outline" className="rounded-md bg-white text-[9px]">{String(status)}</Badge>
                </div>
                <span className="mt-3 block text-sm font-bold text-[#17324d]">{String(title)}</span>
                <span className="mt-1 block text-[11px] text-muted-foreground">{String(note)}</span>
              </button>
            );
          })}
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="sr-only">
            <TabsTrigger value="bulk">{t("現有商品", "Existing products")}</TabsTrigger>
            <TabsTrigger value="evidence">{t("補充證據", "Supporting evidence")}</TabsTrigger>
            <TabsTrigger value="create">{t("新商品", "New products")}</TabsTrigger>
          </TabsList>

          <TabsContent value="bulk" className="mt-0">
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
              <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6">
                <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf3f7] text-[#315f82]">
                      <FileSpreadsheet className="size-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{t("步驟 1 · 最新來源檔", "Step 1 · Fresh source")}</p>
                      <h2 className="mt-1 text-lg font-bold text-[#17324d]">{t("匯入最新 SHOPLINE Bulk Update 匯出檔", "Import the latest SHOPLINE Bulk Update export")}</h2>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {t("內容補全前，須逐字驗證全部 71 個英文表頭、預期的繁中參考列、唯一 Product ID 及商品列警示。", "Validate all 71 English headers exactly, check the expected Traditional Chinese reference row, unique Product IDs and row-level warnings before enrichment.")}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="self-start border-[#d9b18b] bg-[#fbf2e8] text-[#7a4214]">
                    {t("必須使用最新匯出檔", "Fresh export required")}
                  </Badge>
                </div>

                <input
                  ref={bulkInputRef}
                  type="file"
                  accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                  onChange={(event) => chooseBulkFile(event.target.files?.[0] ?? null)}
                  className="sr-only"
                  aria-label={t("選擇 SHOPLINE Bulk Update workbook", "Choose a SHOPLINE Bulk Update workbook")}
                />
                <button
                  type="button"
                  onClick={() => bulkInputRef.current?.click()}
                  onDrop={(event) => {
                    event.preventDefault();
                    chooseBulkFile(event.dataTransfer.files?.[0] ?? null);
                  }}
                  onDragOver={(event) => event.preventDefault()}
                  className="mt-6 grid min-h-48 w-full place-items-center rounded-2xl border-2 border-dashed border-[#bdc7cc] bg-[#fafaf8] px-6 text-center transition-colors hover:border-[#315f82] hover:bg-[#f4f7f8]"
                >
                  <span>
                    <span className="mx-auto grid size-12 place-items-center rounded-2xl border bg-white text-[#315f82] shadow-sm">
                      <UploadCloud className="size-5" />
                    </span>
                    <span className="mt-4 block text-sm font-bold text-[#17324d]">{t("選擇最新 XLSX 匯出檔", "Choose the newest XLSX export")}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{t("XLSX · 執行環境上限為 4 MiB 及 5,000 個商品列", "XLSX · up to 4 MiB and 5,000 product rows in the runtime")}</span>
                  </span>
                </button>
                {bulkFile ? <LocalFile file={bulkFile} onRemove={() => { setBulkFile(null); setBulkError(""); }} /> : null}
                {bulkError ? <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#e0b4ae] bg-[#fbefed] p-3 text-[11px] leading-5 text-[#87352e]" role="alert"><AlertCircle className="mt-0.5 size-4 shrink-0" />{bulkError}</div> : null}

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    [t("表頭規格", "Header contract"), t("71 個精確英文表頭 · 預期繁中參考列", "71 exact EN · expected 繁中")],
                    [t("更新 key", "Update key"), t("Product ID · 必須完全相符", "Product ID · exact match")],
                    [t("可修改範圍", "Writable surface"), t("只限 8 個內容欄位", "8 content columns only")],
                    [t("庫存保護", "Stock protection"), t("中性 · 原始空白或 +0", "Neutral · original blank or +0")],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border bg-[#fafaf8] p-4">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
                      <p className="mt-2 text-xs font-bold text-[#253441]">{value}</p>
                    </div>
                  ))}
                </div>
              </section>

              <aside className="space-y-4">
                <section className="rounded-2xl border border-[#d9b18b] bg-[#fbf2e8] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#7a4214]/70">{t("新鮮度關卡", "Freshness gate")}</p>
                      <h2 className="mt-2 text-base font-bold text-[#7a4214]">{t("參考檔案不可安全上載", "Reference file is not upload-safe")}</h2>
                    </div>
                    <FileWarning className="size-5 text-[#b36a24]" />
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-[#7a4214]/80">
                    {t(`已核實的參考快照於 ${opakBulkUpdateContract.sourceDate} 匯出，只能確認規格；現在使用可能還原過時的價格、分類或狀態值。`, `The verified reference snapshot was exported on ${opakBulkUpdateContract.sourceDate}. It confirms the contract only; using it now could restore stale price, category or status values.`)}
                  </p>
                  <p className="mt-3 border-t border-[#d9b18b]/45 pt-3 text-[10px] font-semibold leading-4 text-[#7a4214]">{t("操作政策：≤24 小時為最新 · 24–72 小時需警示 · >72 小時阻擋輸出。", "Operator policy: ≤24h fresh · 24–72h warning · >72h export blocked.")}</p>
                </section>

                <section className="rounded-2xl border bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-[#17324d]">{t("Opak 參考概況", "Opak reference profile")}</h2>
                    <Badge variant="outline">{t("非即時資料", "Not live")}</Badge>
                  </div>
                  <dl className="mt-4 space-y-3 text-xs">
                    <div className="flex justify-between"><dt className="text-muted-foreground">{t("現有商品", "Existing products")}</dt><dd className="font-semibold tabular-nums">{opakBulkUpdateContract.productRows}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted-foreground">{t("前置零 SKU", "Leading-zero SKUs")}</dt><dd className="font-semibold tabular-nums">{opakReferenceProfile.fourDigitLeadingZeroSkus}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted-foreground">{t("輸入警示", "Input warnings")}</dt><dd className="font-semibold tabular-nums">{opakBulkUpdateContract.warnings}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted-foreground">{t("已測試 Variant 商品列", "Variant rows tested")}</dt><dd className="font-semibold tabular-nums">{opakReferenceProfile.variantRows}</dd></div>
                  </dl>
                  <Button disabled className="mt-5 h-11 w-full bg-[#17324d]">{t("在產品執行環境驗證", "Validate in product runtime")} <ArrowRight className="size-4" /></Button>
                  <p className="mt-3 text-[10px] leading-4 text-muted-foreground">{t("此處已停用；本 Site 未解析或儲存任何 workbook。", "Disabled here. No workbook has been parsed or persisted by this Site.")}</p>
                </section>
              </aside>
            </div>

            <section className="mt-5 rounded-2xl border bg-white p-5 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{t("安全更新次序", "Safe update sequence")}</p>
                  <h2 className="mt-2 text-base font-bold text-[#17324d]">{t("所有關卡保持可見", "Every gate remains visible")}</h2>
                  <p className="mt-2 text-[11px] leading-5 text-muted-foreground">{t("產生檔案不等於 SHOPLINE 已成功匯入。", "File generation is not the same as a successful SHOPLINE import.")}</p>
                </div>
                <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {opakWorkflowRules.slice(0, 4).map((rule, index) => (
                    <li key={rule} className="rounded-xl bg-[#fafaf8] p-4">
                      <span className="grid size-6 place-items-center rounded-full bg-[#17324d] text-[10px] font-bold text-white">{index + 1}</span>
                      <p className="mt-3 text-[11px] leading-5 text-muted-foreground">{t([
                        "每個批次前，先匯入最新 SHOPLINE Bulk Update 匯出檔。",
                        "逐字驗證全部 71 個英文表頭；如有繁中參考列亦須驗證。",
                        "逐字保留 Product ID、SKU、Barcode 及全部 10 個參考欄位。",
                        "AI 修改只限 8 個已批准內容欄位。",
                      ][index], rule)}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </TabsContent>

          <TabsContent value="evidence" className="mt-0">
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
              <section className="rounded-2xl border bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf3f7] text-[#315f82]"><Link2 className="size-5" /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">{t("匯入 workbook 後", "After workbook import")}</p>
                    <h2 className="mt-1 text-lg font-bold text-[#17324d]">{t("把證據連結至現有 SHOPLINE 商品", "Attach evidence to an existing SHOPLINE product")}</h2>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">{t("來源圖片及 PDF 可支援事實擷取，但不屬於商品圖片，亦不能寫入此 Bulk Update template。", "Source images and PDFs support factual extraction. They are not product images and cannot be written into this Bulk Update template.")}</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-semibold">{t("已連結 4 位數 SKU", "Linked 4-digit SKU")}<Input className="mt-2 font-mono" placeholder={t("例如 0013", "e.g. 0013")} /></label>
                  <label className="text-xs font-semibold">{t("遠端 Product ID", "Remote Product ID")}<Input className="mt-2 font-mono" placeholder={t("24 字元 SHOPLINE ID", "24-character SHOPLINE ID")} /></label>
                </div>
                <input ref={evidenceInputRef} type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(event) => addEvidenceFiles(event.target.files)} className="sr-only" aria-label={t("選擇補充證據檔案", "Choose supporting evidence files")} />
                <Button variant="outline" className="mt-5" onClick={() => evidenceInputRef.current?.click()}><UploadCloud className="size-4" /> {t("選擇證據檔案", "Choose evidence files")}</Button>
                {evidenceFiles.length > 0 ? (
                  <div className="mt-4 space-y-2">
                    {evidenceFiles.map((file, index) => (
                      <div key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-xl border bg-[#fafaf8] p-3">
                        <FileImage className="size-4 text-[#315f82]" />
                        <span className="min-w-0 flex-1 truncate text-xs font-semibold">{file.name}</span>
                        <Button variant="ghost" size="icon-sm" onClick={() => setEvidenceFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={t(`移除 ${file.name}`, `Remove ${file.name}`)}><X className="size-4" /></Button>
                      </div>
                    ))}
                  </div>
                ) : null}
                <label className="mt-5 block text-xs font-semibold">{t("操作員備註", "Operator notes")}<Textarea className="mt-2 min-h-28" placeholder={t("記錄已知事實及問題。請勿輸入登入資料或個人資料。", "Record known facts and questions. Do not include credentials or personal data.")} /></label>
              </section>
              <aside className="space-y-4">
                <section className="rounded-2xl border bg-[#17324d] p-5 text-white">
                  <ShieldCheck className="size-5 text-[#efc89f]" />
                  <h2 className="mt-4 text-base font-bold">{t("證據為先，欄位受控", "Evidence-first, field-bounded")}</h2>
                  <p className="mt-2 text-[11px] leading-5 text-white/68">{t(`證據可支援事實，但輸出只可修改 ${opakWritableColumns.length} 個已批准內容欄位；沒有證據支持的值須保持空白或被阻擋。`, `Evidence may support facts, but the export may change only ${opakWritableColumns.length} approved content columns. Unsupported values stay blank or blocked.`)}</p>
                </section>
                <section className="rounded-2xl border bg-white p-5">
                  <h2 className="text-sm font-bold text-[#17324d]">{t("受保護參考範圍", "Protected reference surface")}</h2>
                  <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#faf5e9] p-3 text-[10px] leading-4 text-[#76561e]"><LockKeyhole className="mt-0.5 size-3.5 shrink-0" />{t(`${opakLockedColumns.length} 個 DO NOT EDIT／參考欄位絕不屬於 AI 目標。`, `${opakLockedColumns.length} DO NOT EDIT/reference fields are never AI targets.`)}</div>
                  <Button disabled className="mt-4 w-full">{t("在執行環境連結證據", "Link evidence in runtime")}</Button>
                </section>
              </aside>
            </div>
          </TabsContent>

          <TabsContent value="create" className="mt-0">
            <section className="rounded-2xl border border-[#e0b4ae] bg-white p-5 shadow-[0_8px_30px_rgba(23,50,77,.055)] sm:p-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
                <div>
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fbefed] text-[#a53e35]"><Ban className="size-5" /></span>
                    <div>
                      <Badge variant="outline" className="border-[#e0b4ae] bg-[#fbefed] text-[#87352e]">{t("獨立流程 · 尚未驗證", "Separate workflow · not validated")}</Badge>
                      <h2 className="mt-3 text-lg font-bold text-[#17324d]">{t("請勿使用 Bulk Update workbook 建立商品", "Do not use the Bulk Update workbook to create products")}</h2>
                      <p className="mt-2 max-w-2xl text-xs leading-5 text-muted-foreground">{t("真實 Opak 更新匯出檔沒有 Product Handle、完整 Product Description 或 Images 欄位。檔案以現有 Product ID 為 key，不能證明新商品相容性。", "The real Opak update export has no Product Handle, full Product Description or Images column. It is keyed by an existing Product ID and cannot prove new-product compatibility.")}</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                      ["正式 Opak Create template", "Official Opak Create template"],
                      ["已確認的圖片 URL 分隔符號", "Confirmed image URL delimiter"],
                      ["1–5 件商品 SHOPLINE UAT", "1–5 product SHOPLINE UAT"],
                    ].map(([itemZh, itemEn]) => (
                      <div key={itemEn} className="rounded-xl border bg-[#fafaf8] p-4"><CircleDashed className="size-4 text-[#7b8790]" /><p className="mt-3 text-xs font-semibold">{t(itemZh, itemEn)}</p><p className="mt-1 text-[10px] text-muted-foreground">{t("啟用前必須提供", "Required before enablement")}</p></div>
                    ))}
                  </div>
                </div>
                <aside className="rounded-2xl border bg-[#fbefed] p-5">
                  <AlertCircle className="size-5 text-[#a53e35]" />
                  <h3 className="mt-4 text-sm font-bold text-[#87352e]">{t("功能實況", "Capability truth")}</h3>
                  <p className="mt-2 text-[11px] leading-5 text-[#87352e]/80">{t("Wukong 可保留證據及草稿，但此審閱版本不得聲稱可產生符合 Opak 規格的 Create 檔案或上載商品圖片。", "Wukong may retain evidence and drafts, but this review build must not claim that it can generate an Opak-valid create file or upload product images.")}</p>
                  <Button disabled className="mt-5 w-full">{t("Create 輸出未開放", "Create export unavailable")}</Button>
                </aside>
              </div>
            </section>
          </TabsContent>
        </Tabs>

        <section className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed bg-[#f8f7f3] p-4">
          <RefreshCcw className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-xs font-bold">{t("重試而不重複建立", "Retry without duplication")}</p>
            <p className="mt-1 text-[11px] leading-5 text-muted-foreground">{t("匯入失敗時，必須以同一來源 digest 及警示重新開啟同一批次；絕不能靜默建立重複草稿或遠端商品。", "A failed import must reopen the same batch with its source digest and warnings. It must never create silent duplicate drafts or remote products.")}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
