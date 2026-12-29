import Image from "next/image";

export default async function Article({ slug }: { slug: string }) {
  const { default: Content, metadata } = await import(
    `@/app/Posts/BlogPosts/${slug}.mdx`
  );
  return (
    <div className="mx-8 text-gray-800">
      <div className="w-fit uppercase font-light text-[12px] bg-black py-1 px-2 text-slate-400 font-mono tracking-[.25rem] mb-6 -mx-8">
        {metadata.tags}
      </div>
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1 min-w-0 self-end aspect-video">
          <Image
            src={metadata.banner}
            alt={metadata.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col items-center justify-center text-center gap-2">
          <div className="max-w-full wrap-break-word text-7xl font-bold text-slate-700">
            {metadata.title}
          </div>
          <div className="text-xs text-slate-500 border border-slate-500 px-3 py-1 mb-8">
            {metadata.date}
          </div>
        </div>
      </div>

      <div className="prose max-w-none **:text-gray-800 prose-code:text-green-400 prose-lg prose-slate">
        <Content />
      </div>
    </div>
  );
}
