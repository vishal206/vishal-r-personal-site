import Link from "next/link";
import GithubIcon from "./githubIcon";
import RssIcon from "./rssIcon";
import LinkedInIcon from "./linkedInIcon";

export default function Header() {
  return (
    <div className="flex h-18 gap-4 mt-5 mb-10 max-w-6xl mx-auto text-gray-800">
      {/* <Link href="/" className="bg-green-300 aspect-square rounded-md" /> */}
      <div className="flex flex-col w-fit h-full justify-center">
        <div className="flex flex-1 gap-2">
          <a
            href="https://github.com/vishal206"
            target="_blank"
            className="relative aspect-square rounded-md text-lime-500 transition-colors hover:text-gray-800"
          >
            <GithubIcon className="absolute h-full w-full" />
          </a>
          <a
            href="https://www.linkedin.com/in/vishal-r-profile"
            target="_blank"
            className="relative aspect-square rounded-md text-mauve-600 transition-colors hover:text-blue-500"
          >
            <LinkedInIcon className="absolute h-full w-full" />
          </a>
          <a
            href="https://github.com/vishal206"
            target="_blank"
            className="relative aspect-square rounded-md text-[#F99000] transition-colors hover:text-amber-700"
          >
            <RssIcon className="absolute h-full w-full" />
          </a>
        </div>
        <Link
          href="/"
          className="font-bold text-4xl flex-2 h-full text-sky-700 hover:text-sky-900"
        >
          Vishal R
        </Link>
        <div className="uppercase font-light text-[8px] tracking-[.25rem] pl-1">
          Software Engineer
        </div>
      </div>
    </div>
  );
}
