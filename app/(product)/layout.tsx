import { headers } from "next/headers";

import { WukongShell } from "@/components/wukong-shell";

export default async function ProductLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") === "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : encodedFullName;
  const operatorName = fullName || email?.split("@")[0] || "審閱操作員";

  return <WukongShell operatorName={operatorName}>{children}</WukongShell>;
}
