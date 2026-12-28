import { Post } from "@/utils/posts";
import Image from "next/image";

export default function ArticleItem({ post }: { post: Post }) {
  return (
    <div className="flex flex-col gap-2 ">
      <div className="rounded-2xl border border-gray-200 bg-gray-50">
        <div className="relative w-full aspect-video">
          <Image
            src={post.banner || "/default-banner.jpg"}
            alt={post.title}
            fill
            className="rounded-t-xl object-cover"
          />
        </div>
        <div className="h-20 p-2 flex flex-col justify-between gap-1">
          <div className="text-sm">{post.title}</div>
          <div className=" text-xs text-gray-500">
            {post.date} . {post.tags}
          </div>
        </div>
      </div>
    </div>
  );
}
