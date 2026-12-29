import { Post } from "@/utils/posts";
import Image from "next/image";
import Link from "next/link";

export default function ArticleItem({ post }: { post: Post }) {
  return (
    <Link
      className="flex flex-col gap-2 h-full group transition-all"
      href={`/article/${post.slug}`}
    >
      <div className="h-full flex flex-col overflow-hidden ">
        <div className="relative w-full aspect-video">
          <Image
            src={post.banner || "/default-banner.jpg"}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="py-1 flex-1 flex flex-col justify-start gap-3">
          <div className="flex flex-row w-fit justify-between bg-foreground text-white px-2 uppercase font-light text-xs font-doto group-hover:bg-primary">
            <div className="">{post.tags}</div>
          </div>
          <div className="text-lg font-display font-bold text-foreground leading-5 group-hover:text-primary">
            {post.title}
          </div>
        </div>
      </div>
    </Link>
  );
}
