import ArticleSection from "./components/articleSection";
import Header from "./components/header";

export default function Home() {
  return (
    <div className="font-sans subpixel-antialiased cursor-default bg-background">
      <div className="flex flex-col justify-between bg-[#e6d2e7] h-screen bg-[url(/assets/background.jpg)] bg-cover bg-center gap-4">
        <div>
          <Header />
          <div className="max-w-6xl mx-auto text-7xl font-semibold text-foreground h-[45vh] tracking-wide text-left">
            <div className="mb-12">{"Yo! I'm Vishal Ravi,"}</div> A Software
            engineer at Condé Nast Technology Lab, working with React, Python
            and LLM agents.
          </div>
        </div>
        <div className="self-end font-normal text-sm bg-black py-1 px-2 text-white font-doto">
          This app was not vibe coded
        </div>
      </div>
      <ArticleSection />
    </div>
  );
}
