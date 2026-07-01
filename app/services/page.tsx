import Link from "next/link";
import {
  Armchair,
  BriefcaseBusiness,
  Building2,
  Hammer,
  LampDesk,
  Sofa,
  Ruler,
  Paintbrush,
  ArrowUpRight,
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
const services = [
  {
    title: "Residential Interior Design",
    icon: Sofa,
    text: "Complete interior design for homes, apartments, and private residences.",
  },
  {
    title: "Luxury Apartment Styling",
    icon: Armchair,
    text: "Elegant styling solutions for modern apartments and premium living spaces.",
  },
  {
    title: "Office & Workspace Design",
    icon: BriefcaseBusiness,
    text: "Functional, stylish workspaces designed to support productivity and brand presence.",
  },
  {
    title: "Furniture Selection",
    icon: LampDesk,
    text: "Curated furniture pieces selected for comfort, quality, balance, and visual harmony.",
  },
  {
    title: "Space Planning",
    icon: Building2,
    text: "Smart layouts that improve movement, flow, comfort, and room functionality.",
  },
  {
    title: "Renovation Styling",
    icon: Hammer,
    text: "Modern styling and finishing guidance for upgraded or renovated spaces.",
  },
  {
    title: "Interior Consultation",
    icon: Ruler,
    text: "Professional guidance for layout, materials, colours, styling, and design direction.",
  },
  {
    title: "Colour & Material Styling",
    icon: Paintbrush,
    text: "Premium colour palettes and material combinations for timeless interiors.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#080705] text-white">
      <Navbar />

      <section className="px-5 pb-20 pt-32 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1400px] text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
            Luxora Services
          </p>

          <h1 className="mx-auto max-w-4xl font-serif text-5xl leading-tight text-[#f5e6c8] md:text-7xl">
            Premium Interior Design Services
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/60 md:text-lg">
            From concept development to styling and renovation guidance, Luxora
            creates thoughtful interiors that feel elegant, functional, and
            deeply personal.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f1e8] px-5 py-24 text-[#120f0a] md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1400px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group border border-black/10 bg-white/60 p-8 transition duration-300 hover:-translate-y-2 hover:border-[#a27b3f]/40 hover:bg-white"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#a27b3f]/30 text-[#a27b3f] transition group-hover:bg-[#a27b3f] group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h2 className="mt-8 font-serif text-2xl">{service.title}</h2>

                <p className="mt-4 text-sm leading-7 text-black/60">
                  {service.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-24 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-10 border border-white/10 bg-white/[0.03] p-8 md:grid-cols-[1fr_0.7fr] md:p-12">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
              Our Process
            </p>

            <h2 className="font-serif text-4xl text-[#f5e6c8] md:text-5xl">
              From idea to finished space.
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-white/60">
              We begin by understanding your lifestyle, goals, taste, and space.
              Then we create a clear design direction, select materials,
              furniture, and styling details, and help bring the final space to
              life with elegance and precision.
            </p>
          </div>

          <div className="space-y-5">
            {["Discovery", "Design Direction", "Material Selection", "Execution Support"].map(
              (step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-5 border-b border-white/10 pb-5 last:border-b-0"
                >
                  <span className="font-serif text-3xl text-[#c6a15b]">
                    0{index + 1}
                  </span>
                  <p className="text-white/80">{step}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#c6a15b] px-5 py-16 text-black md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-4xl">Ready to transform your space?</h2>
            <p className="mt-2 text-black/70">
              Let’s create something beautiful together.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-black px-7 py-4 text-sm font-semibold text-white"
          >
            Book Consultation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}