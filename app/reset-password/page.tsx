import type { Metadata } from "next";
import { AuthPreview } from "@/components/auth-preview";
export const metadata: Metadata = { title: "建立新密碼" };
export default function ResetPasswordPage() { return <AuthPreview mode="reset" />; }
