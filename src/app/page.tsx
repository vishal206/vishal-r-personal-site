import ArticleSection from "./components/articleSection";
import Header from "./components/header";

export default function Home() {
  return (
    <div className="font-sans subpixel-antialiased cursor-default">
      <Header />
      {/* TODO: Add a one line resume here */}
      <ArticleSection />
    </div>
  );
}
