import Article from "@/app/components/article";
import Header from "@/app/components/header";

export default async function Page({ params }: PageProps<"/article/[slug]">) {
  const { slug } = await params;
  return (
    <div className="bg-white">
      <div className="flex flex-row gap-4 justify-center max-w-6xl mx-auto">
        <div className="flex-4 ">
          <Header />
          <Article slug={slug} />
        </div>
        <div className="flex-1 bg-green-200 h-screen sticky top-0">
          <div className="w-5 h-5 bg-blue-500"></div>
        </div>
      </div>
    </div>
  );
}
