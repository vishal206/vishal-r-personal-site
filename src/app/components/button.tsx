import Link from "next/link";

export default function Button({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="font-bold text-sm bg-white py-1 px-2 text-gray-700 font-doto hover:bg-primary hover:text-gray-200 transition-colors"
    >
      {label}
    </Link>
  );
}
