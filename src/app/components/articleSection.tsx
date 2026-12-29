import { getAllPosts } from "@/utils/posts";
import ArticleItem from "./articleItem";
import ArticleMainItem from "./articleMainItem";
import Button from "./button";

export default async function ArticleSection() {
  const posts = (await getAllPosts()).slice(0, 5);
  return (
    <div className="">
      <div className="flex justify-between items-center">
        <div className="font-normal text-sm bg-black py-1 px-2 text-white font-doto">
          Articles I wrote
        </div>
      </div>

      <div className="flex max-w-6xl mx-auto">
        <div className="flex-4 mr-10">
          <ArticleMainItem post={posts[0]} />
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex-1">
            <ArticleItem post={posts[1]} />
          </div>
          <div className="flex-1">
            <ArticleItem post={posts[2]} />
          </div>
          <div className="flex-1">
            <Button href="/article" label="More Article ->" />
          </div>
        </div>
      </div>
    </div>
  );
}
