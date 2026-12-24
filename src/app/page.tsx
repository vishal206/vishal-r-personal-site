import ArticleSection from "./components/articleSection";
import Header from "./components/header";

export default function Home() {
  return (
    <div className="bg-black font-sans subpixel-antialiased mt-8 mx-36">
      <Header />
      <ArticleSection />
    </div>
  );
}
