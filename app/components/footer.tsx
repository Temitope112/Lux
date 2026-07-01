import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const socialLinks = [
  { icon: FaFacebookF, href: "https://facebook.com" },
  { icon: FaInstagram, href: "https://instagram.com" },
  { icon: FaLinkedinIn, href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080705] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          <div>
            <h2 className="font-serif text-4xl tracking-[0.15em] text-[#c6a15b]">
              LUXORA
            </h2>

            <p className="mt-6 max-w-sm leading-8 text-white/60">
              Designing beautiful interiors that inspire everyday living
              through elegance, comfort, and timeless craftsmanship.
            </p>

            <div className="mt-8 flex gap-4">
              {socialLinks.map(({ icon: Icon, href }, index) => (
                <Link
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c6a15b] hover:bg-[#c6a15b] hover:text-black hover:shadow-[0_10px_30px_rgba(198,161,91,.35)]"
                >
                  <Icon size={17} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-serif text-2xl text-[#f5e6c8]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              {["Home", "Projects", "Services", "About", "Contact"].map(
                (item) => (
                  <Link
                    key={item}
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-white/60 transition hover:text-[#c6a15b]"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-serif text-2xl text-[#f5e6c8]">
              Services
            </h3>

            <div className="space-y-4 text-white/60">
              <p>Residential Interior</p>
              <p>Apartment Styling</p>
              <p>Office Design</p>
              <p>Furniture Selection</p>
              <p>Space Planning</p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-[#f5e6c8]">
              Newsletter
            </h3>

            <p className="mt-5 leading-8 text-white/60">
              Receive interior inspiration, design trends and Luxora updates.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto]">
              <div className="relative">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder=" "
                  className="peer h-16 w-full border border-white/10 bg-[#11100c] px-5 pt-6 text-white outline-none transition-all duration-300 placeholder:text-transparent focus:border-[#c6a15b]"
                />

                <label
                  htmlFor="newsletter-email"
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-sm text-white/40 transition-all duration-300 peer-focus:top-4 peer-focus:text-xs peer-focus:text-[#c6a15b] peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#c6a15b]"
                >
                  Your Email Address
                </label>
              </div>

              <button className="inline-flex h-16 items-center justify-center gap-3 bg-gradient-to-r from-[#b88b4a] via-[#d9b56f] to-[#b88b4a] px-7 font-semibold tracking-wider text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_15px_35px_rgba(198,161,91,0.35)]">
                Subscribe
                <ArrowUpRight size={18} />
              </button>
            </div>

            <p className="mt-5 text-sm text-white/40">
              No spam. Just elegant design inspiration.
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} Luxora. All Rights Reserved.</p>

          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-[#c6a15b]">
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition hover:text-[#c6a15b]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}