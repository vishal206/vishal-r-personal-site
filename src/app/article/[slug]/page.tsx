import Article from "@/app/components/article";
import Header from "@/app/components/header";

export default async function Page({ params }: PageProps<"/article/[slug]">) {
  const { slug } = await params;
  return (
    <div className="bg-white">
      <div className="bg-[#4a188e]">
        <Header />
      </div>
      <div className="flex flex-row justify-center">
        <div className="flex-1 bg-green-200 h-screen sticky top-0">
          <div className="w-5 h-5 bg-blue-500"></div>
        </div>
        <div className="flex-4 min-w-0">
          <Article slug={slug} />
        </div>
      </div>
    </div>
  );
}
