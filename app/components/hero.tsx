import Image from "next/image";
import { ArrowUpRight, Award, Building2, Users } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080705] px-5 pt-24 text-white md:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(198,161,91,0.16),transparent_35%)]" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-96px)] max-w-[1400px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Left Content */}
        <div className="relative z-20">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.35em] text-[#c6a15b]">
            Premium Interior Design
          </p>

          <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[82px]">
            Designing Spaces That Feel{" "}
            <span className="text-[#c6a15b]">Elegant, Warm</span> & Timeless
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/70">
            Luxora creates refined interiors for homes, apartments, offices, and
            lifestyle spaces with a focus on comfort, beauty, and lasting
            quality.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button className="inline-flex items-center justify-center gap-3 bg-[#c6a15b] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1">
              View Projects
              <ArrowUpRight size={18} />
            </button>

            <button className="inline-flex items-center justify-center gap-3 border border-[#c6a15b]/70 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#c6a15b] hover:text-black">
              Book Consultation
              <ArrowUpRight size={18} />
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid max-w-2xl grid-cols-3 border-t border-white/10 pt-8">
            <div className="flex gap-3 border-r border-white/10 pr-4">
              <Award className="mt-2 text-[#c6a15b]" size={30} />
              <div>
                <h3 className="font-serif text-4xl text-white">12+</h3>
                <p className="mt-1 text-xs text-white/60">Years Experience</p>
              </div>
            </div>

            <div className="flex gap-3 border-r border-white/10 px-4">
              <Building2 className="mt-2 text-[#c6a15b]" size={30} />
              <div>
                <h3 className="font-serif text-4xl text-white">150+</h3>
                <p className="mt-1 text-xs text-white/60">
                  Projects Completed
                </p>
              </div>
            </div>

            <div className="flex gap-3 pl-4">
              <Users className="mt-2 text-[#c6a15b]" size={30} />
              <div>
                <h3 className="font-serif text-4xl text-white">98%</h3>
                <p className="mt-1 text-xs text-white/60">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative min-h-[420px] lg:min-h-[650px]">
          <div className="absolute right-[-120px] top-0 h-full w-[115%] overflow-hidden rounded-l-[320px] border-l border-t border-[#c6a15b]/60">
            <Image
              src="/herop.jpg"
              alt="Luxury interior design"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#080705] via-[#080705]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080705]/80 via-transparent to-transparent" />
          </div>

          {/* Floating Quote */}
          <div className="absolute bottom-10 left-0 max-w-[280px] border border-[#c6a15b]/50 bg-[#11100c]/90 p-6 backdrop-blur-xl">
            <p className="text-sm leading-7 text-white/75">
              “We design interiors that feel personal, elevated, and deeply
              livable.”
            </p>

            <p className="mt-4 text-sm font-semibold text-[#c6a15b]">
              — Luxora Studio
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}