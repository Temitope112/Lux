import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#b99158] via-[#d4b27a] to-[#b99158] px-5 py-20 md:px-8 lg:px-12">
      <div className="absolute left-0 top-0 h-full w-72 bg-[url('/cta-left.jpg')] bg-cover bg-center opacity-20" />

      <div className="absolute right-0 top-0 h-full w-72 bg-[url('/cta-right.jpg')] bg-cover bg-center opacity-20" />

      <div className="relative mx-auto flex max-w-[1300px] flex-col items-center justify-between gap-8 lg:flex-row">
        <div className="text-center lg:text-left">
          <h2 className="font-serif text-4xl leading-tight text-white md:text-6xl">
            Ready to transform your space?
          </h2>

          <p className="mt-4 text-lg text-white/80">
            Let's create something beautiful together.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-[#080705] px-8 py-5 text-sm font-semibold uppercase tracking-wider text-white transition duration-300 hover:bg-white hover:text-black"
        >
          Book Consultation
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}