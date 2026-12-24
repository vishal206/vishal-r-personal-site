export default async function Article({ slug }: { slug: string }) {
  const { default: Content, metadata } = await import(
    `@/app/Posts/BlogPosts/${slug}.mdx`
  );
  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="text-4xl font-bold">{metadata.title}</div>
      <div className="text-sm text-gray-500 mb-8">{metadata.description}</div>
      <Content />
    </div>
  );
}
