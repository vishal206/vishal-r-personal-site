import { Post } from "@/utils/posts";
import Image from "next/image";
import Link from "next/link";

export default function ArticleMainItem({ post }: { post: Post }) {
  return (
    <Link
      className="flex flex-col gap-2 h-full "
      href={`/article/${post.slug}`}
    >
      <div className="h-full flex flex-col rounded-2xl border border-gray-200 bg-gray-50">
        <div className="relative w-full aspect-video">
          <Image
            src={post.banner || "/default-banner.jpg"}
            alt={post.title}
            fill
            className="rounded-t-xl object-cover"
          />
        </div>
        <div className="flex-1 p-2 flex flex-col justify-between gap-1">
          <div className="text-sm text-gray-800">{post.title}</div>
          <div className="text-sm text-gray-800 line-clamp-5">
            {post.description}
          </div>
          <div className="text-xs text-gray-500">
            {post.date} . {post.tags}
          </div>
        </div>
      </div>
    </Link>
  );
}
