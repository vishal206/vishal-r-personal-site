import Image from "next/image";

export default async function Article({ slug }: { slug: string }) {
  const { default: Content, metadata } = await import(
    `@/app/Posts/BlogPosts/${slug}.mdx`
  );
  return (
    <div className="">
      <div className="w-fit font-normal text-sm bg-black py-1 px-4 text-white font-doto mb-6">
        {metadata.tags}
      </div>
      <div>
        <div className="flex gap-2 mb-6 max-w-5xl mx-auto">
          <div className="relative flex-1 min-w-0 self-end aspect-video">
            <Image
              src={metadata.banner}
              alt={metadata.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0 flex flex-col items-center justify-center text-center gap-2">
            <div className="max-w-full wrap-break-word text-7xl font-bold text-foreground font-display">
              {metadata.title}
            </div>
            <div className="text-[12px] font-normal font-mono text-foreground/60 border border-foreground/60 px-2 py-0.5 mb-8">
              {metadata.date}
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto prose **:text-gray-800 prose-code:text-green-400 prose-lg prose-slate">
          <Content />
        </div>
      </div>
    </div>
  );
}
