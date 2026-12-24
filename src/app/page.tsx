import ArticleSection from "./components/articleSection";
import Header from "./components/header";

export default function Home() {
  return (
    <div className="bg-black font-sans subpixel-antialiased">
      <Header />
      <ArticleSection />
    </div>
  );
}
