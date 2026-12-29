import Header from "../components/header";
import { getAllPosts } from "@/utils/posts";
import ArticleItem from "../components/articleItem";

export default async function Article() {
  const posts = await getAllPosts();
  return (
    <div className="bg-[#e6d2e7]">
      <Header />
      <div className="text-9xl font-bold text-[#1b152b] text-center h-[45vh] tracking-wide">
        Articles
      </div>
      <ul className="grid grid-cols-4 gap-4 mx-4">
        {posts.map((post) => (
          <li key={post.slug} className=" ">
            <ArticleItem post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
