import Link from "next/link";

export default function Button({
  label,
  href,
  target,
}: {
  label: string;
  href: string;
  target?: "_blank";
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="font-bold text-sm bg-white py-1 px-2 text-gray-700 font-doto hover:bg-primary hover:text-gray-200 transition-colors"
    >
      {label}
    </Link>
  );
}
