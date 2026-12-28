import { Post } from "@/utils/posts";
import Image from "next/image";
import Link from "next/link";

export default function ArticleMainItem({ post }: { post: Post }) {
  return (
    <Link className="flex flex-col gap-2 h-full" href={`/article/${post.slug}`}>
      <div className="h-full flex flex-col overflow-hidden ">
        <div className="w-fit uppercase font-light text-[8px] bg-gray-600 py-1 px-2 text-slate-100 font-mono tracking-[.25rem]">
          {post.tags}
        </div>
        <div className="relative w-full aspect-video">
          <Image
            src={post.banner || "/default-banner.jpg"}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 py-1 flex flex-col justify-evenly gap-1">
          <div className="text-2xl font-display font-black text-foreground">
            {post.title}
          </div>
          <div className="text-sm/5.5 tracking-wide text-foreground font-stack-sans font-light line-clamp-4">
            {post.description}
          </div>
          <div className="text-xs font-extralight text-foreground/70 uppercase tracking-[.1rem]">
            {post.date}
          </div>
        </div>
      </div>
    </Link>
  );
}
