import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Award, Users, Building2 } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
const values = [
  {
    icon: Award,
    title: "Excellence",
    text: "Every project is executed with precision, craftsmanship and attention to detail.",
  },
  {
    icon: Users,
    title: "Client First",
    text: "We design around your lifestyle, preferences and long-term comfort.",
  },
  {
    icon: Building2,
    title: "Innovation",
    text: "Blending timeless elegance with modern interior solutions.",
  },
];

const process = [
  "Initial Consultation",
  "Space Planning",
  "Concept Development",
  "Material Selection",
  "Execution & Styling",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080705] text-white">
      <Navbar />

      {/* Hero */}

      <section className="px-5 pt-32 pb-24 md:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
            About Luxora
          </p>

          <h1 className="font-serif text-5xl leading-tight text-[#f5e6c8] md:text-7xl">
            We Design Spaces That Tell Stories.
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/60">
            Luxora is a premium interior design studio dedicated to creating
            timeless residential and commercial spaces through thoughtful
            planning, elegant materials and exceptional craftsmanship.
          </p>
        </div>
      </section>

      {/* Story */}

      <section className="px-5 py-20 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative h-[650px] overflow-hidden rounded-sm">
            <Image
              src="/interior.jpg"
              alt="Interior Designers"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="font-semibold uppercase tracking-[0.3em] text-[#c6a15b]">
              Our Story
            </p>

            <h2 className="mt-6 font-serif text-5xl text-[#f5e6c8]">
              Elegant interiors designed for modern living.
            </h2>

            <p className="mt-8 leading-9 text-white/65">
              Since our inception, Luxora has transformed residential homes,
              apartments, hospitality spaces and executive offices into
              environments that balance luxury, comfort and functionality.
            </p>

            <p className="mt-6 leading-9 text-white/65">
              Every project begins with understanding our clients and ends with
              spaces that feel personal, timeless and beautifully crafted.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}

      <section className="bg-[#f7f1e8] px-5 py-24 text-black md:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="uppercase tracking-[0.3em] text-[#a27b3f]">
              Our Values
            </p>

            <h2 className="mt-5 font-serif text-5xl">
              What Defines Luxora
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="bg-white p-10 shadow-sm transition hover:-translate-y-2"
                >
                  <Icon className="text-[#a27b3f]" size={40} />

                  <h3 className="mt-8 font-serif text-3xl">
                    {value.title}
                  </h3>

                  <p className="mt-5 leading-8 text-black/60">
                    {value.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}

      <section className="px-5 py-24 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="uppercase tracking-[0.3em] text-[#c6a15b]">
              Our Process
            </p>

            <h2 className="mt-5 font-serif text-5xl text-[#f5e6c8]">
              Every beautiful space starts with a conversation.
            </h2>
          </div>

          <div className="space-y-8">
            {process.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-6 border-b border-white/10 pb-6"
              >
                <span className="font-serif text-4xl text-[#c6a15b]">
                  0{index + 1}
                </span>

                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-[#c6a15b]" />

                  <h3 className="text-xl">{step}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="bg-[#c6a15b] px-5 py-20 text-center text-black">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <h3 className="font-serif text-6xl">12+</h3>
            <p className="mt-2">Years Experience</p>
          </div>

          <div>
            <h3 className="font-serif text-6xl">150+</h3>
            <p className="mt-2">Projects</p>
          </div>

          <div>
            <h3 className="font-serif text-6xl">98%</h3>
            <p className="mt-2">Happy Clients</p>
          </div>

          <div>
            <h3 className="font-serif text-6xl">20+</h3>
            <p className="mt-2">Design Awards</p>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="px-5 py-24 text-center">
        <h2 className="font-serif text-5xl text-[#f5e6c8]">
          Ready to transform your space?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-white/60">
          Let's collaborate to create an interior that reflects your personality
          and enhances your lifestyle.
        </p>

        <Link
          href="/contact"
          className="mt-10 inline-flex items-center gap-3 bg-[#c6a15b] px-8 py-4 font-semibold text-black transition hover:scale-105"
        >
          Book Consultation
          <ArrowUpRight />
        </Link>
      </section>
      <Footer />
    </main>
  );
}