import Header from "../components/header";
import { getAllPosts } from "@/utils/posts";
import ArticleItem from "../components/articleItem";

export default async function Article() {
  const posts = await getAllPosts();
  return (
    <div className="bg-background2 cursor-default">
      <Header />
      <div className="text-9xl font-bold text-foreground text-center mb-20 tracking-wide">
        Articles
      </div>
      <ul className="grid grid-cols-3 gap-8 max-w-6xl mx-auto">
        {posts.map((post) => (
          <li key={post.slug} className=" ">
            <ArticleItem post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
