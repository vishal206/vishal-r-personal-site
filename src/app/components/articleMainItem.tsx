import { Post } from "@/utils/posts";
import Image from "next/image";
import Link from "next/link";

export default function ArticleMainItem({ post }: { post: Post }) {
  return (
    <Link className="flex flex-col gap-2 h-full" href={`/article/${post.slug}`}>
      <div className="h-full flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 hover:border-gray-400 transition-all">
        <div className="relative w-full aspect-video">
          <Image
            src={post.banner || "/default-banner.jpg"}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 p-3 flex flex-col justify-evenly gap-1">
          <div className="text-2xl font-display font-black text-gray-800">
            {post.title}
          </div>
          <div className="text-sm/5.5 tracking-wide text-gray-700 font-stack-sans font-light line-clamp-5">
            {post.description}
          </div>
          <div className="text-xs font-extralight text-gray-500 uppercase tracking-[.1rem]">
            {post.date}
          </div>
        </div>
      </div>
    </Link>
  );
}
