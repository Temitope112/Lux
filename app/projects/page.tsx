import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
const projects = [
  {
    title: "Modern Lagos Apartment",
    category: "Residential",
    image: "/modern 1.jpg",
    description:
      "A warm, modern apartment designed with layered textures, soft lighting, and functional luxury.",
  },
  {
    title: "Minimalist Family Home",
    category: "Residential",
    image: "/fam.jpg",
    description:
      "A calm family home focused on simplicity, comfort, open space, and timeless neutral tones.",
  },
  {
    title: "Luxury Office Lounge",
    category: "Commercial",
    image: "/office.jpg",
    description:
      "A premium executive lounge designed to balance productivity, comfort, and brand presence.",
  },
  {
    title: "Contemporary Living Room",
    category: "Residential",
    image: "/living-room.jpg",
    description:
      "A refined living space with elegant furniture, warm lighting, and premium material finishes.",
  },
  {
    title: "Boutique Hotel Suite",
    category: "Hospitality",
    image: "/hotel.jpg",
    description:
      "A boutique-inspired suite designed for relaxation, beauty, and an elevated guest experience.",
  },
  {
    title: "Executive Workspace",
    category: "Commercial",
    image: "/workspace.jpg",
    description:
      "A modern workspace created with clean lines, focused zones, and luxury office styling.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#080705] text-white">
      <Navbar />

      <section className="px-5 pb-20 pt-32 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1400px] text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
            Luxora Projects
          </p>

          <h1 className="mx-auto max-w-4xl font-serif text-5xl leading-tight text-[#f5e6c8] md:text-7xl">
            Spaces Designed With Elegance & Purpose
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/60 md:text-lg">
            Explore a curated collection of residential, commercial, and
            lifestyle interiors crafted with refined materials, thoughtful
            layouts, and timeless design.
          </p>
        </div>
      </section>

      <section className="px-5 pb-28 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-2 hover:border-[#c6a15b]/50"
            >
              <div className="relative h-[320px] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute left-5 top-5 bg-[#c6a15b] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-black">
                  {project.category}
                </span>
              </div>

              <div className="p-7">
                <h2 className="font-serif text-3xl text-[#f5e6c8]">
                  {project.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {project.description}
                </p>

                <Link
                  href={`/projects/${project.title
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                  className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#c6a15b] transition hover:gap-5"
                >
                  View Project
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#c6a15b] px-5 py-16 text-black md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-4xl">
              Ready to create your dream space?
            </h2>
            <p className="mt-2 text-black/70">
              Let’s design an interior that feels beautiful, functional, and
              timeless.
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