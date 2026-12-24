import Image from "next/image";

export default async function Article({ slug }: { slug: string }) {
  const { default: Content, metadata } = await import(
    `@/app/Posts/BlogPosts/${slug}.mdx`
  );
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-xs text-green-400 font-mono uppercase tracking-[.25rem] mb-2">
        {metadata.tags}
      </div>
      <div className="text-4xl font-bold">{metadata.title}</div>
      <div className="relative w-full aspect-video">
        <Image
          src={metadata.banner}
          alt={metadata.title}
          fill
          sizes="100vw"
          className="rounded-xl"
        />
      </div>
      <div className="text-sm text-gray-500 mb-8">{metadata.date}</div>
      <Content />
    </div>
  );
}
