"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Eye,
  EyeOff,
  FileCheck2,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { LanguageToggle, useLocale } from "@/components/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

type AuthMode = "signin" | "register" | "set-password" | "forgot" | "reset";

type AuthPreviewProps = {
  mode: AuthMode;
  frontPage?: boolean;
};

const reviewFacts = [
  ["71", "SHOPLINE 範本欄位", "SHOPLINE template columns"],
  ["8", "可修改內容欄位", "writable content fields"],
  ["0", "直接 SHOPLINE 寫入", "direct SHOPLINE writes"],
] as const;

export function AuthPreview({ mode, frontPage = false }: AuthPreviewProps) {
  const { t } = useLocale();
  const [showPassword, setShowPassword] = useState(false);

  const content: Record<
    AuthMode,
    {
      eyebrowZh: string;
      eyebrowEn: string;
      titleZh: string;
      titleEn: string;
      descriptionZh: string;
      descriptionEn: string;
      actionZh: string;
      actionEn: string;
    }
  > = {
    signin: {
      eyebrowZh: frontPage ? "工作區入口" : "歡迎回來",
      eyebrowEn: frontPage ? "Workspace access" : "Welcome back",
      titleZh: "登入 Wukong 工作區",
      titleEn: "Sign in to Wukong",
      descriptionZh: "使用已獲邀請及由工作區管理員核准的帳戶登入。",
      descriptionEn: "Use an invited account approved by your workspace administrator.",
      actionZh: "原型暫不提供",
      actionEn: "Not available in prototype",
    },
    register: {
      eyebrowZh: "只限受邀帳戶",
      eyebrowEn: "Invited accounts only",
      titleZh: "完成受邀帳戶登記",
      titleEn: "Complete invited enrollment",
      descriptionZh: "請使用邀請電郵內的連結建立帳戶；Wukong 不提供公開自行登記。",
      descriptionEn: "Use the link in your invitation email. Wukong does not offer public self-service registration.",
      actionZh: "原型暫不提供",
      actionEn: "Not available in prototype",
    },
    "set-password": {
      eyebrowZh: "受邀帳戶設定",
      eyebrowEn: "Invited account setup",
      titleZh: "設定帳戶密碼",
      titleEn: "Set your account password",
      descriptionZh: "有效邀請經正式產品執行環境核實後，才可啟用工作區帳戶。",
      descriptionEn: "The production runtime must verify a valid invitation before activating a workspace account.",
      actionZh: "原型暫不提供",
      actionEn: "Not available in prototype",
    },
    forgot: {
      eyebrowZh: "帳戶復原",
      eyebrowEn: "Account recovery",
      titleZh: "忘記密碼？",
      titleEn: "Forgot your password?",
      descriptionZh: "輸入工作電郵。如有相符帳戶，正式系統才會發送重設指示，並顯示一致回應。",
      descriptionEn: "Enter your work email. The production system should send instructions only for a matching account and return the same safe response.",
      actionZh: "原型暫不提供",
      actionEn: "Not available in prototype",
    },
    reset: {
      eyebrowZh: "密碼重設",
      eyebrowEn: "Password reset",
      titleZh: "建立新密碼",
      titleEn: "Create a new password",
      descriptionZh: "安全重設連結須由正式產品執行環境驗證，完成後亦應撤銷舊有登入工作階段。",
      descriptionEn: "The production runtime must verify the secure reset link and revoke existing sessions after completion.",
      actionZh: "原型暫不提供",
      actionEn: "Not available in prototype",
    },
  };

  const selected = content[mode];
  const showsEmail = mode === "signin" || mode === "register" || mode === "forgot";
  const showsPassword = mode !== "forgot";
  const showsConfirmation = mode === "register" || mode === "set-password" || mode === "reset";
  const isNewPassword = mode !== "signin";

  return (
    <main className="min-h-screen bg-[#f3f1eb] text-[#182432] lg:grid lg:grid-cols-[minmax(390px,.84fr)_minmax(560px,1.16fr)]">
      <a
        href="#auth-form"
        className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-semibold text-[#17324d] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t("跳至登入表格", "Skip to sign-in form")}
      </a>

      <section className="relative overflow-hidden bg-[#17324d] px-5 py-6 text-white sm:px-8 lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:px-10 lg:py-9 xl:px-14">
        <div className="absolute inset-0 subtle-grid opacity-20" aria-hidden="true" />
        <div className="relative flex items-center justify-between gap-4">
          <Link
            href="/pilot"
            className="flex items-center gap-3 rounded-xl"
            aria-label={t("前往 Wukong 試點介紹", "Go to the Wukong pilot overview")}
          >
            <span className="grid size-10 place-items-center rounded-xl bg-[#f1d4b5] text-sm font-black tracking-[-0.08em] text-[#17324d] shadow-[inset_0_0_0_1px_rgba(255,255,255,.6)]">
              WK
            </span>
            <span>
              <span className="block text-sm font-bold">Wukong</span>
              <span className="block text-[9px] uppercase tracking-[0.17em] text-white/48">Catalog Operations OS</span>
            </span>
          </Link>
          <LanguageToggle inverse />
        </div>

        <div className="relative my-12 hidden max-w-xl lg:block">
          <Badge className="border-white/14 bg-white/[0.08] text-white">
            {t("Evidence-first 商品目錄營運", "Evidence-first catalog operations")}
          </Badge>
          <p className="mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-4xl xl:text-[46px]">
            {t("先核實證據，再批准內容。", "Verify evidence before approving content.")}
          </p>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/62 sm:leading-7">
            {t(
              "Wukong 將來源檔、AI 建議、人手審批及 SHOPLINE 匯入證明分開管理，避免把已產生檔案誤當成已完成更新。",
              "Wukong separates source files, AI proposals, human approval and SHOPLINE import proof, so a generated artifact is never mistaken for a completed update.",
            )}
          </p>

          <dl className="mt-7 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.055]">
            {reviewFacts.map(([value, labelZh, labelEn], index) => (
              <div key={labelEn} className={`p-3 sm:p-4 ${index ? "border-l border-white/10" : ""}`}>
                <dt className="text-2xl font-bold tabular-nums text-[#f1d4b5]">{value}</dt>
                <dd className="mt-1 text-[9px] leading-4 text-white/52 sm:text-[10px]">{t(labelZh, labelEn)}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 hidden rounded-2xl border border-white/10 bg-[#10273c]/65 p-5 sm:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#efc89f]">
              {t("存取原則", "Access principles")}
            </p>
            <ul className="mt-4 grid gap-3 text-[11px] leading-5 text-white/66 xl:grid-cols-2">
              <li className="flex gap-2"><BadgeCheck className="mt-0.5 size-4 shrink-0 text-[#efc89f]" />{t("邀請制帳戶及工作區成員資格", "Invite-gated accounts and workspace membership")}</li>
              <li className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#efc89f]" />{t("角色權限必須由後端強制執行", "Roles must be enforced by the backend")}</li>
              <li className="flex gap-2"><FileCheck2 className="mt-0.5 size-4 shrink-0 text-[#efc89f]" />{t("所有輸出保留人工審批關卡", "Every output keeps a human approval gate")}</li>
              <li className="flex gap-2"><LockKeyhole className="mt-0.5 size-4 shrink-0 text-[#efc89f]" />{t("正式環境直接寫入維持停用", "Production direct writes remain disabled")}</li>
            </ul>
          </div>
        </div>

        <div className="relative mt-7 hidden items-center justify-between gap-4 text-[10px] text-white/40 lg:flex">
          <span>{t("Opak SHOPLINE Bulk Update 試點", "Opak SHOPLINE Bulk Update pilot")}</span>
          <Link href="/pilot" className="font-semibold text-white/66 hover:text-white">
            {t("了解試點範圍", "View pilot scope")} <ArrowRight className="ml-1 inline size-3" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="auth-form" className="grid min-h-[calc(100vh-150px)] place-items-center px-4 py-8 sm:px-8 lg:min-h-screen lg:px-12 lg:py-12">
        <div className="w-full max-w-[470px]">
          <div className="mb-5 flex items-center justify-between gap-4">
            <Button asChild variant="ghost" size="sm" className="-ml-3 text-muted-foreground">
              <Link href="/pilot"><ArrowLeft className="size-4" aria-hidden="true" />{t("返回試點介紹", "Back to pilot overview")}</Link>
            </Button>
            <Badge variant="outline" className="border-[#d6c39e] bg-[#faf5e9] text-[#76561e]">
              {t("審閱介面", "Review interface")}
            </Badge>
          </div>

          <div className="rounded-[26px] border bg-white p-5 shadow-[0_24px_75px_rgba(23,50,77,.09)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#edf3f7] text-[#315f82]">
                {mode === "signin" ? <KeyRound className="size-5" aria-hidden="true" /> : mode === "forgot" ? <Mail className="size-5" aria-hidden="true" /> : mode === "register" ? <UserRound className="size-5" aria-hidden="true" /> : <LockKeyhole className="size-5" aria-hidden="true" />}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#b36a24]">
                {t(selected.eyebrowZh, selected.eyebrowEn)}
              </span>
            </div>

            <h1 className="mt-5 text-[28px] font-bold tracking-[-0.04em] text-[#17324d] sm:text-[32px]">
              {t(selected.titleZh, selected.titleEn)}
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {t(selected.descriptionZh, selected.descriptionEn)}
            </p>

            <div role="status" className="mt-5 flex gap-3 rounded-xl border border-[#d6c39e] bg-[#faf5e9] p-3.5 text-[11px] leading-5 text-[#76561e]">
              <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <strong>{t("原型預覽：", "Prototype preview:")}</strong>{" "}
                {t("身份驗證及電郵傳送尚未連接。請勿輸入真實登入資料；系統不會提交登入或密碼重設要求。", "Authentication and email delivery are not connected. Do not enter real credentials; no sign-in or reset request will be submitted.")}
              </span>
            </div>

            <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
              {mode === "register" ? (
                <label htmlFor="auth-name" className="block text-xs font-semibold">
                  {t("姓名", "Full name")}
                  <Input id="auth-name" className="mt-2 h-11" placeholder={t("受邀帳戶姓名", "Invited account name")} autoComplete="name" />
                </label>
              ) : null}

              {showsEmail ? (
                <label htmlFor="auth-email" className="block text-xs font-semibold">
                  {t("工作電郵", "Work email")}
                  <Input id="auth-email" type="email" className="mt-2 h-11" placeholder="name@company.com" autoComplete="email" inputMode="email" />
                </label>
              ) : null}

              {showsPassword ? (
                <div>
                  <label htmlFor="auth-password" className="block text-xs font-semibold">
                    {isNewPassword ? t("新密碼", "New password") : t("密碼", "Password")}
                  </label>
                  <div className="relative mt-2">
                    <Input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      className="h-11 pr-11"
                      placeholder={t("12–128 個字元", "12–128 characters")}
                      autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-md text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? t("隱藏密碼", "Hide password") : t("顯示密碼", "Show password")}
                    >
                      {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                    </button>
                  </div>
                </div>
              ) : null}

              {showsConfirmation ? (
                <label htmlFor="auth-confirm-password" className="block text-xs font-semibold">
                  {t("確認新密碼", "Confirm new password")}
                  <Input id="auth-confirm-password" type={showPassword ? "text" : "password"} className="mt-2 h-11" placeholder={t("再次輸入密碼", "Enter the password again")} autoComplete="new-password" />
                </label>
              ) : null}

              {mode === "signin" ? (
                <div className="flex items-center justify-between gap-4 text-[11px]">
                  <label htmlFor="remember-device" className="flex items-center gap-2 text-muted-foreground">
                    <Checkbox id="remember-device" disabled />
                    {t("記住此裝置", "Remember this device")}
                  </label>
                  <Link href="/forgot-password" className="font-semibold text-[#315f82] hover:underline">
                    {t("忘記密碼？", "Forgot password?")}
                  </Link>
                </div>
              ) : null}

              {isNewPassword && showsPassword ? (
                <div className="rounded-xl bg-[#f6f7f5] p-3 text-[10px] leading-4 text-muted-foreground">
                  <p className="font-semibold text-foreground">{t("密碼基本要求", "Password baseline")}</p>
                  <p className="mt-1 flex gap-2"><Check className="mt-0.5 size-3 shrink-0 text-[#2e6b58]" aria-hidden="true" />{t("長度 12–128 個字元；正式政策須由後端驗證。", "Use 12–128 characters; the backend must enforce the final policy.")}</p>
                </div>
              ) : null}

              <Button type="submit" className="h-11 w-full" disabled title={t("正式身份驗證尚未連接", "Production authentication is not connected")}>
                {t(selected.actionZh, selected.actionEn)} <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>

            {mode === "signin" ? (
              <div className="mt-5 border-t pt-5">
                <p className="mb-3 text-center text-[10px] uppercase tracking-[0.13em] text-muted-foreground">{t("示範工作區入口", "Sample workspace access")}</p>
                <Button asChild variant="outline" className="h-11 w-full border-[#b9c8d3] bg-[#edf3f7] text-[#17324d] hover:bg-[#e1ebf1]">
                  <Link href="/dashboard"><FileCheck2 className="size-4" aria-hidden="true" />{t("查看匿名示範工作區", "View anonymised sample workspace")}</Link>
                </Button>
                <p className="mt-2 text-center text-[10px] leading-4 text-muted-foreground">
                  {t("這不會建立已驗證的登入工作階段。", "This does not create an authenticated session.")}
                </p>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-[11px]">
              {mode === "signin" ? (
                <Link href="/register" className="font-semibold text-[#315f82] hover:underline">
                  {t("已收到邀請？設定帳戶", "Have an invitation? Set up your account")}
                </Link>
              ) : (
                <Link href="/signin" className="font-semibold text-[#315f82] hover:underline">
                  <ArrowLeft className="mr-1 inline size-3" aria-hidden="true" />{t("返回登入", "Back to sign in")}
                </Link>
              )}
              <Link href="/pilot" className="text-muted-foreground hover:text-foreground">
                {t("了解 Wukong", "About Wukong")}
              </Link>
            </div>
          </div>

          <p className="mt-5 text-center text-[10px] leading-5 text-muted-foreground">
            {t("登入只會確認身份；工作區存取權及角色權限必須由機構另行指派。", "Sign-in confirms identity only; workspace access and role authorization must be assigned separately by the organisation.")}
          </p>
        </div>
      </section>
    </main>
  );
}
