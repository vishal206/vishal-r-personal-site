import Header from "../components/header";
import { getAllPosts } from "@/utils/posts";
import Link from "next/link";

export default async function Article() {
  const posts = await getAllPosts();
  return (
    <div>
      <Header />
      <ul className="max-w-6xl mx-auto space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/article/${post.slug}`}
              className="hover:underline text-black"
            >
              {post.title}
            </Link>
            <span>{post.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
