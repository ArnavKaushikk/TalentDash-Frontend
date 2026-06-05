"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/salaries", label: "Salaries" },
  { href: "/companies", label: "Companies" },
  { href: "/compare", label: "Compare" },
  { href: "/ingest", label: "Add Salary" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-[#EBEBEB] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold text-[#222222]"
        >
          TalentDash
        </Link>

        <div className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "font-semibold text-[#FF5A5F]"
                  : "text-[#484848] hover:text-[#FF5A5F]"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}