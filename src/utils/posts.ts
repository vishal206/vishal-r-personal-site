import { readdir } from "fs/promises";
import path from "path";

export type PostMetadata = {
  title: string;
  date: string;
  tags: string[];
  banner?: string;
  description?: string;
};

export type Post = PostMetadata & {
  slug: string;
};

const POSTS_DIR = path.join(process.cwd(), "src/app/Posts/BlogPosts");

export async function getAllPosts(): Promise<Post[]> {
  const files = await readdir(POSTS_DIR);
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const slug = file.replace(/\.mdx$/, "");
        const { metadata } = (await import(
          `@/app/Posts/BlogPosts/${file}`
        )) as { metadata: PostMetadata };
        return {
          slug,
          ...metadata,
        };
      }),
  );
  return posts.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
