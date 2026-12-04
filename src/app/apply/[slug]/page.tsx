import PublicDriverApplication from "@/components/drivers/PublicDriverApplication";

export default async function PublicDriverApplicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PublicDriverApplication slug={slug} />;
}
