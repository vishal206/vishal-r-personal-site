import Header from "../components/header";
import { getAllPosts } from "@/utils/posts";
import Link from "next/link";
import ArticleItem from "../components/articleItem";

export default async function Article() {
  const posts = await getAllPosts();
  return (
    <div>
      <Header />
      <ul className="grid grid-cols-4 gap-4 max-w-6xl mx-auto">
        {posts.map((post) => (
          <li key={post.slug} className=" ">
            <Link
              href={`/article/${post.slug}`}
              className="hover:underline text-black"
            >
              <ArticleItem post={post} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
