"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Boxes,
  ChevronDown,
  CircleHelp,
  FileSpreadsheet,
  Gauge,
  Layers3,
  ListChecks,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LanguageToggle, useLocale } from "@/components/locale-provider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Overview", zh: "總覽", href: "/dashboard", icon: Gauge },
  { label: "Catalog", zh: "產品目錄", href: "/catalog", icon: Boxes },
  { label: "Work Queue", zh: "工作佇列", href: "/queue", icon: ListChecks },
  { label: "Bulk Update", zh: "匯入／更新", href: "/listings/new", icon: FileSpreadsheet },
  { label: "Enrichment Batches", zh: "內容批次", href: "/batches", icon: Layers3 },
  { label: "Jobs", zh: "任務與復原", href: "/jobs", icon: Activity },
  { label: "AI Quality", zh: "AI 品質與用量", href: "/quality", icon: WandSparkles },
];

function BrandMark() {
  return (
    <div
      aria-hidden="true"
      className="grid size-9 place-items-center rounded-xl bg-[#f1d4b5] text-[#17324d] shadow-[inset_0_0_0_1px_rgba(255,255,255,.55)]"
    >
      <span className="text-sm font-black tracking-[-0.08em]">WK</span>
    </div>
  );
}

function Navigation() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <nav aria-label={t("主要導覽", "Primary navigation")} className="flex flex-col gap-1.5">
      {navigation.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Button
            key={item.href}
            variant="ghost"
            asChild
            className={cn(
              "h-auto min-h-11 w-full justify-start rounded-xl px-3 py-2.5 text-left text-sidebar-foreground/72 hover:bg-sidebar-accent hover:text-white",
              active &&
                "bg-white/11 text-white shadow-[inset_3px_0_0_#d39a63] hover:bg-white/14",
            )}
          >
            <Link href={item.href}>
              <Icon className="size-[18px]" aria-hidden="true" />
              <span className="min-w-0 text-[13px] font-semibold leading-4">
                {t(item.zh, item.label)}
              </span>
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}

function SidebarContent({ operatorName }: { operatorName: string }) {
  const { t } = useLocale();

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-[76px] items-center gap-3 border-b border-sidebar-border px-5">
        <BrandMark />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-bold tracking-tight text-white">Wukong</span>
            <Badge className="border-white/15 bg-white/10 px-1.5 py-0 text-[9px] text-white">
              {t("審閱", "REVIEW")}
            </Badge>
          </div>
          <p className="truncate text-[10px] uppercase tracking-[0.16em] text-white/48">
            {t("商品目錄營運 OS", "Catalog Operations OS")}
          </p>
        </div>
      </div>

      <div className="border-b border-sidebar-border px-4 py-4">
        <button className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.045] px-3 text-left transition-colors hover:bg-white/[0.075]">
          <span className="grid size-7 place-items-center rounded-lg bg-[#31516b] text-[10px] font-bold text-white">
            RW
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-semibold text-white">{t("商品目錄審閱工作台", "Catalog review workspace")}</span>
            <span className="block truncate text-[10px] text-white/55">{t("71 欄 SHOPLINE 試點", "71-column SHOPLINE pilot")}</span>
          </span>
          <ChevronDown className="size-3.5 text-white/45" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <Navigation />
        <div className="my-4 h-px bg-sidebar-border" />
        <Button
          variant="ghost"
          asChild
          className="h-11 w-full justify-start rounded-xl px-3 text-sidebar-foreground/72 hover:bg-sidebar-accent hover:text-white"
        >
          <Link href="/admin">
            <Settings2 className="size-[18px]" aria-hidden="true" />
            <span>
              <span className="block text-[13px] font-semibold leading-4">{t("管理設定", "Admin")}</span>
            </span>
          </Link>
        </Button>
      </div>

      <div className="border-t border-sidebar-border p-4">
        <div className="mb-3 rounded-xl border border-[#cf9b65]/25 bg-[#cf9b65]/10 p-3">
          <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold text-[#f0d2b2]">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            {t("只限手動上載 · 沒有即時寫入", "Manual upload only · No live writes")}
          </div>
          <p className="text-[10px] leading-4 text-white/52">
            {t("AI 只可修改 8 個內容欄位；SHOPLINE 重新匯入仍由人手控制。", "AI may change eight content fields only. SHOPLINE re-import remains human-controlled.")}
          </p>
        </div>
        <div className="flex items-center gap-3 px-1">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-semibold text-white">
            {operatorName.slice(0, 2).toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-white">{operatorName}</span>
            <span className="block text-[10px] text-white/50">{t("審閱者角色", "Reviewer role")}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function WukongShell({
  children,
  operatorName,
}: {
  children: React.ReactNode;
  operatorName: string;
}) {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] border-r border-sidebar-border lg:block">
          <SidebarContent operatorName={operatorName} />
        </aside>

        <div className="lg:pl-[252px]">
          <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-white/94 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="size-11 lg:hidden" aria-label={t("開啟導覽", "Open navigation")}>
                    <Menu className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[286px] border-0 p-0 sm:max-w-[286px]">
                  <SheetHeader className="sr-only">
                    <SheetTitle>{t("Wukong 導覽", "Wukong navigation")}</SheetTitle>
                    <SheetDescription>{t("瀏覽商品目錄營運工作台。", "Navigate the catalog operations workspace.")}</SheetDescription>
                  </SheetHeader>
                  <SidebarContent operatorName={operatorName} />
                </SheetContent>
              </Sheet>

              <Link href="/dashboard" className="flex items-center gap-2 lg:hidden" aria-label={t("Wukong 總覽", "Wukong overview")}>
                <BrandMark />
                <span className="hidden text-sm font-bold sm:inline">Wukong</span>
              </Link>

              <Button
                variant="outline"
                asChild
                className="ml-auto hidden h-10 w-full max-w-[420px] justify-start gap-3 rounded-xl border-[#d8dddf] bg-[#fafaf8] px-3 text-muted-foreground shadow-none sm:flex lg:ml-0"
              >
                <Link href="/catalog">
                  <Search className="size-4" aria-hidden="true" />
                  <span className="text-xs">{t("搜尋名稱、4 位數 SKU 或 Product ID", "Search title, 4-digit SKU or Product ID")}</span>
                  <kbd className="ml-auto rounded border bg-white px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">⌘K</kbd>
                </Link>
              </Button>
            </div>

            <div className="ml-3 flex items-center gap-1.5">
              <LanguageToggle />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-10" asChild>
                    <Link href="/system-map" aria-label={t("Template 規格及路由圖", "Template contract and route map")}>
                      <CircleHelp className="size-[18px]" />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{t("Template 規格及路由圖", "Template contract & route map")}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-10" asChild>
                    <Link href="/quality" aria-label={t("AI 品質及可追溯性", "AI quality and traceability")}>
                      <Sparkles className="size-[18px]" />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{t("AI 品質及可追溯性", "AI quality & traceability")}</TooltipContent>
              </Tooltip>
              <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden="true" />
              <button className="hidden min-h-10 items-center gap-2 rounded-lg px-2 text-left hover:bg-muted sm:flex">
                <span className="grid size-7 place-items-center rounded-full bg-[#e9edf0] text-[10px] font-bold text-primary">
                  {operatorName.slice(0, 2).toUpperCase()}
                </span>
                <span className="hidden text-xs font-semibold xl:block">{operatorName}</span>
                <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </button>
            </div>
          </header>

          <main id="main-content" className="min-h-[calc(100vh-4rem)]">
            {children}
          </main>

          <nav
            aria-label={t("流動版主要導覽", "Mobile primary navigation")}
            className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t bg-white px-2 pb-[max(.4rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-8px_28px_rgba(23,50,77,.08)] lg:hidden"
          >
            {navigation.slice(0, 4).map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-[9px] font-medium text-muted-foreground hover:bg-muted hover:text-primary",
                    active && "bg-[#edf3f7] text-primary",
                  )}
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                  <span>{t(item.zh, item.label)}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </TooltipProvider>
  );
}
