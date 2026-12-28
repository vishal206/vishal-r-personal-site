import Header from "../components/header";
import { getAllPosts } from "@/utils/posts";
import ArticleItem from "../components/articleItem";

export default async function Article() {
  const posts = await getAllPosts();
  return (
    <div className="bg-[#4a188e]">
      <Header />
      <div className="text-9xl font-bold text-[#6ff7ec] text-center h-[45vh] tracking-wide">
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
