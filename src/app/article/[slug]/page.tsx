import Article from "@/app/components/article";

export default async function Page({ params }: PageProps<"/article/[slug]">) {
  const { slug } = await params;
  return <Article slug={slug} />;
}
