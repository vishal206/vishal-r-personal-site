import Image from "next/image";

export default async function Article({ slug }: { slug: string }) {
  const { default: Content, metadata } = await import(
    `@/app/Posts/BlogPosts/${slug}.mdx`
  );
  return (
    <div className="cursor-default">
      <div className="flex gap-6 mb-18">
        <div className="flex-1 min-w-0 flex flex-col items-center justify-around text-center">
          <div className="w-fit font-bold text-sm bg-black py-1 px-4 text-white font-doto">
            {metadata.tags}
          </div>
          <div className="max-w-full wrap-break-word text-6xl font-bold text-foreground font-display">
            {metadata.title}
          </div>
          <div className="text-[12px] font-normal font-mono text-foreground/60 border border-foreground/60 px-2 py-0.5">
            {metadata.date}
          </div>
        </div>
        <div className="relative flex-2 min-w-0 self-center aspect-video">
          <Image
            src={metadata.banner}
            alt={metadata.title}
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto prose **:text-gray-800 prose-code:text-green-400 prose-slate prose-p:text-justify prose-p:text-xl prose-p:font-extralight prose-h1:font-display prose-strong:text-primary">
        <Content />
      </div>
    </div>
  );
}
