import Link from "next/link";

export default function Header() {
  return (
    <div className="flex h-18 gap-4 mt-5 mb-12 max-w-6xl mx-auto text-gray-800">
      <Link href="/" className="bg-green-300 aspect-square rounded-md" />
      <div className="flex flex-col w-full h-full justify-center">
        <div className="flex flex-1 gap-2">
          <div className="bg-green-200 aspect-square rounded-md" />
          <div className="bg-green-200 aspect-square rounded-md" />
          <div className="bg-green-200 aspect-square rounded-md" />
        </div>
        <div className="font-bold text-xl">Vishal R</div>
        <div className="uppercase font-light text-xs tracking-[.25rem]">
          Software Engineer
        </div>
      </div>
    </div>
  );
}
