"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/cv", label: "CV" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const path = usePathname();
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-50 border-b">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-xl font-extrabold text-sky-700">
          INTAZAR KHAN
        </Link>

        <nav className="flex items-center gap-4">
          <ul className="hidden md:flex items-center gap-6">
            {NAV.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`font-medium ${path === link.href ? "text-sky-600 underline" : "text-gray-700 hover:text-sky-600"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="md:hidden">
            <Link href="/cv" className="text-sm px-3 py-2 bg-sky-600 text-white rounded">
              CV
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
