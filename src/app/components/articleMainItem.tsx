import { Post } from "@/utils/posts";
import Image from "next/image";
import Link from "next/link";

export default function ArticleMainItem({ post }: { post: Post }) {
  return (
    <Link
      className="flex flex-col gap-2 h-full group transition-all"
      href={`/article/${post.slug}`}
    >
      <div className="h-full flex flex-col overflow-hidden ">
        <div className="relative w-full aspect-video mb-2">
          <Image
            src={post.banner || "/default-banner.jpg"}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex flex-row w-fit justify-between bg-foreground text-white py-1 px-2 uppercase font-light text-xs font-doto tracking-[.25rem] group-hover:bg-primary">
            <div className="">{post.tags}</div>
          </div>
          <div className="text-lg font-doto font-black text-foreground group-hover:text-primary">
            {post.title}
          </div>
          <div className="text-xs/5.5 text-justify tracking-wide text-foreground font-stack-sans font-extralight line-clamp-3 group-hover:text-primary">
            {post.description}
          </div>
        </div>
      </div>
    </Link>
  );
}
