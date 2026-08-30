export const opakBulkUpdateContract = {
  specVersion: "opak-2026-05",
  sourceDate: "21 May 2026",
  sheetName: "Default",
  columns: 71,
  headerRows: 2,
  productRows: 500,
  writableFields: 8,
  lockedFields: 10,
  warnings: 7,
} as const;

export const opakWritableColumns = [
  { key: "nameZh", en: "Product Name (Traditional Chinese)", zh: "商品名稱（繁體中文）" },
  { key: "summaryEn", en: "Product Summary (English)", zh: "商品摘要（英文）" },
  { key: "summaryZh", en: "Product Summary (Traditional Chinese)", zh: "商品摘要（繁體中文）" },
  { key: "seoTitleEn", en: "SEO Title (English)", zh: "SEO 標題（英文）" },
  { key: "seoTitleZh", en: "SEO Title (Traditional Chinese)", zh: "SEO 標題（繁體中文）" },
  { key: "seoDescriptionEn", en: "SEO Description (English)", zh: "SEO 簡介（英文）" },
  { key: "seoDescriptionZh", en: "SEO Description (Traditional Chinese)", zh: "SEO 簡介（繁體中文）" },
  { key: "seoKeywords", en: "SEO Keywords", zh: "SEO 關鍵字" },
] as const;

export const opakLockedColumns = [
  "Product ID (DO NOT EDIT)",
  "Quantity (DO NOT EDIT)",
  "Variant ID (DO NOT EDIT)",
  "Variant (English) (DO NOT EDIT)",
  "Variant (Traditional Chinese) (DO NOT EDIT)",
  "Variant Quantity (DO NOT EDIT)",
  "SL_STOCK_ID(DO NOT EDIT)",
  "Warehouse(DO NOT EDIT)",
  "SL_KEY0(DO NOT EDIT)",
  "SL_KEY1(DO NOT EDIT)",
] as const;

export const opakReferenceProfile = {
  uniqueProductIds: 500,
  uniqueSkus: 500,
  fourDigitLeadingZeroSkus: 500,
  leadingZeroBarcodes: 25,
  untranslatedNames: 499,
  missingSummaries: 489,
  duplicatedSeoTitles: 487,
  duplicatedSeoDescriptions: 491,
  seoTitleMirrorsName: 392,
  seoDescriptionMirrorsSeoTitle: 407,
  keywordsMirrorName: 478,
  missingCategories: 2,
  negativeQuantityRows: 4,
  unlimitedQuantityRows: 1,
  zeroSalePriceRows: 24,
  variantRows: 0,
} as const;

export const opakWorkflowRules = [
  "Import a fresh SHOPLINE Bulk Update export before every batch.",
  "Verify all 71 English headers exactly; validate the Traditional Chinese reference row when present.",
  "Preserve Product ID, SKU, Barcode and all 10 reference fields byte-for-byte.",
  "Limit AI changes to the eight approved content columns.",
  "Keep both stock deltas neutral (+0 or an original blank); reset any non-neutral value to +0.",
  "Export changed rows only and show a field-level diff before approval.",
  "Require a reviewer to approve the exact version before download.",
  "Re-import manually to SHOPLINE; no live write is implied by file generation.",
] as const;
