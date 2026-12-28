import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between items-start h-18 gap-4 bg-[#4a188e] text-foreground px-4">
      <Link
        href="/"
        className="uppercase font-light text-[12px] bg-foreground py-1 px-2 text-gray-700 font-mono tracking-[.25rem] hover:bg-gray-700 hover:text-foreground transition-colors"
      >
        Vishal R
      </Link>
      <div className="flex flex-row h-6 gap-4">
        <Link
          href="/article"
          className="uppercase font-light text-[12px] bg-foreground py-1 px-2 text-gray-700 font-mono tracking-[.25rem] hover:bg-gray-700 hover:text-foreground transition-colors"
        >
          Articles
        </Link>
        <Link
          href="https://github.com/vishal206"
          target="_blank"
          className="uppercase font-light text-[12px] bg-foreground py-1 px-2 text-gray-700 font-mono tracking-[.25rem] hover:bg-gray-700 hover:text-foreground transition-colors"
        >
          Github
        </Link>
        <Link
          href="https://www.linkedin.com/in/vishal-r-profile"
          target="_blank"
          className="uppercase font-light text-[12px] bg-foreground py-1 px-2 text-gray-700 font-mono tracking-[.25rem] hover:bg-gray-700 hover:text-foreground transition-colors"
        >
          LinkedIn
        </Link>
        <Link
          href="/"
          target="_blank"
          className="uppercase font-light text-[12px] bg-foreground py-1 px-2 text-gray-700 font-mono tracking-[.25rem] hover:bg-gray-700 hover:text-foreground transition-colors"
        >
          RSS
        </Link>
      </div>
    </div>
  );
}
