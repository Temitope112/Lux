import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Modern Lagos Apartment",
    category: "Residential",
    image: "/modern 1.jpg",
  },
  {
    title: "Minimalist Family Home",
    category: "Residential",
    image: "/fam.jpg",
  },
  {
    title: "Luxury Office Lounge",
    category: "Commercial",
    image: "/office.jpg",
  },
];

export default function HomeProjects() {
  return (
    <section
      id="projects"
      className="bg-[#080705] px-5 py-24 text-white md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
              Our Work
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-3 text-sm font-semibold text-[#c6a15b] transition hover:gap-5"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative h-[360px] overflow-hidden rounded-sm border border-white/10 bg-white/5"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm text-[#c6a15b]">{project.category}</p>

                <h3 className="mt-2 font-serif text-2xl text-white">
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}