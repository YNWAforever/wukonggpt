import type { Metadata } from "next";
import { AuthPreview } from "@/components/auth-preview";
export const metadata: Metadata = { title: "登入" };
export default function SignInPage() { return <AuthPreview mode="signin" />; }
