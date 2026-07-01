"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[#080705]/90 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          : "border-transparent bg-[#080705]/60 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-8 lg:px-12">
        <Link
          href="/"
          className="font-serif text-2xl font-bold tracking-[0.12em] text-[#c6a15b]"
        >
          LUXORA
        </Link>

        <div className="hidden items-center gap-10 text-sm font-medium text-white/80 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative transition hover:text-[#c6a15b]"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#c6a15b] transition-all duration-300 hover:w-full" />
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden border border-[#c6a15b]/60 px-6 py-3 text-sm font-semibold text-[#f5e6c8] transition-all duration-300 hover:bg-[#c6a15b] hover:text-black hover:shadow-[0_0_30px_rgba(198,161,91,.35)] md:inline-flex"
        >
          Book Consultation →
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-white/10 p-2 text-white lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#080705] px-5 py-6 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-white/80 transition hover:text-[#c6a15b]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="border border-[#c6a15b]/60 px-6 py-3 text-center text-sm font-semibold text-[#f5e6c8]"
            >
              Book Consultation →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}