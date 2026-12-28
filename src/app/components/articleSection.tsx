import { getAllPosts } from "@/utils/posts";
import ArticleItem from "./articleItem";
import ArticleMainItem from "./articleMainItem";
import Link from "next/link";

export default async function ArticleSection() {
  const posts = (await getAllPosts()).slice(0, 5);
  return (
    <div className="max-w-[85vw] mx-auto">
      <div className="flex justify-between items-center">
        <div className="uppercase font-light text-xs text-sky-700 font-mono tracking-[.25rem]">
          Articles I wrote
        </div>
        <Link
          href="/article"
          className="uppercase font-light text-xs text-sky-700 font-mono tracking-[.25rem] hover:text-sky-900 hover:italic"
        >
          More Articles {"->"}
        </Link>
      </div>

      <div className="grid grid-cols-4 grid-rows-2 gap-6 mt-4 ">
        <div className="col-span-2 row-span-2 ">
          <ArticleMainItem post={posts[0]} />
        </div>
        <div className="col-start-3">
          <ArticleItem post={posts[1]} />
        </div>
        <div className="col-start-3 row-start-2">
          <ArticleItem post={posts[2]} />
        </div>
        <div className="col-start-4 row-start-1">
          <ArticleItem post={posts[3]} />
        </div>
        <div className="col-start-4 row-start-2 ">
          <ArticleItem post={posts[4]} />
        </div>
      </div>
    </div>
  );
}
