import type { Metadata } from "next";
import { AuthPreview } from "@/components/auth-preview";
export const metadata: Metadata = { title: "設定受邀帳戶密碼" };
export default function SetPasswordPage() { return <AuthPreview mode="set-password" />; }
