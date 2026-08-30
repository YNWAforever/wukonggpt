import type { Metadata } from "next";
import { AuthPreview } from "@/components/auth-preview";
export const metadata: Metadata = { title: "完成受邀登記" };
export default function RegisterPage() { return <AuthPreview mode="register" />; }
