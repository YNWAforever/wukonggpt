import type { Metadata } from "next";

import { ListingReviewWorkspace } from "@/components/listing-review-workspace";

export const metadata: Metadata = { title: "SHOPLINE Bulk Update 審閱" };

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ListingReviewWorkspace key={id} id={id} />;
}
