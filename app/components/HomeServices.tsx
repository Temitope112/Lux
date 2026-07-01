import {
  Armchair,
  BriefcaseBusiness,
  Building2,
  Hammer,
  LampDesk,
  Sofa,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Residential Interior Design",
    icon: Sofa,
    text: "Beautiful and functional home interiors tailored to your lifestyle.",
  },
  {
    title: "Luxury Apartment Styling",
    icon: Armchair,
    text: "Elevate your apartment with timeless style and modern elegance.",
  },
  {
    title: "Office & Workspace Design",
    icon: BriefcaseBusiness,
    text: "Productive and inspiring workspaces that reflect your brand.",
  },
  {
    title: "Furniture Selection",
    icon: LampDesk,
    text: "Curated furniture pieces that blend comfort, quality and style.",
  },
  {
    title: "Space Planning",
    icon: Building2,
    text: "Smart layouts that maximize space and enhance flow.",
  },
  {
    title: "Renovation Styling",
    icon: Hammer,
    text: "Transform existing spaces with modern updates and details.",
  },
];

export default function HomeServices() {
  return (
    <section id="services" className="bg-[#f7f1e8] px-5 py-24 text-[#120f0a] md:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#a27b3f]">
            What We Do
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">Our Services</h2>

          <div className="mx-auto mt-4 h-px w-16 bg-[#a27b3f]" />
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group border-r border-black/10 px-4 text-center last:border-r-0"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#a27b3f]/30 text-[#a27b3f] transition group-hover:-translate-y-2 group-hover:bg-[#a27b3f] group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 font-serif text-xl leading-tight">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-black/55">
                  {service.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 border border-[#a27b3f]/50 px-7 py-3 text-sm font-semibold text-[#7a5a2c] transition hover:bg-[#a27b3f] hover:text-white"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}