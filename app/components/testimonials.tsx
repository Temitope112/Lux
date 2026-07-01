import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amaka O.",
    role: "Lagos, Nigeria",
    image: "/client 1.jpg",
    text: "Luxora transformed my apartment into a beautiful, functional, and elegant space. Their attention to detail is unmatched.",
  },
  {
    name: "David A.",
    role: "Entrepreneur",
    image: "/client 2.jpg",
    text: "Professional, creative, and easy to work with. They delivered beyond what I imagined.",
  },
  {
    name: "Sophie E.",
    role: "Homeowner",
    image: "/client 1.jpg",
    text: "The design process was smooth and the results were stunning. Highly recommended!",
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-[#080705] px-5 py-24 text-white md:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
            What Our Clients Say
          </p>
        </div>

        <div className="relative mt-12">
          <button className="absolute left-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#11100c] text-[#c6a15b] lg:flex">
            <ChevronLeft size={20} />
          </button>

          <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="group bg-[#11100c] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-2 hover:bg-[#15130f]"
              >
                <Quote
                  size={38}
                  className="fill-[#c6a15b] text-[#c6a15b]"
                />

                <p className="mt-5 min-h-[120px] text-sm leading-7 text-white/75">
                  {item.text}
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">{item.name}</h3>
                    <p className="text-xs text-white/45">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button className="absolute right-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#11100c] text-[#c6a15b] lg:flex">
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#c6a15b]" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
      </div>
    </section>
  );
}