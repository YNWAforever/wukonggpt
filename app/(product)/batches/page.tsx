import type { Metadata } from "next";

import { EnrichmentBatchWorkspace } from "@/components/enrichment-batch-workspace";

export const metadata: Metadata = { title: "內容補全批次" };

export default function EnrichmentBatchesPage() {
  return <EnrichmentBatchWorkspace />;
}
