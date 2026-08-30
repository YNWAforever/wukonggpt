import type { Metadata } from "next";
import { AuthPreview } from "@/components/auth-preview";
export const metadata: Metadata = { title: "忘記密碼" };
export default function ForgotPasswordPage() { return <AuthPreview mode="forgot" />; }
