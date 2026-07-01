"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Navbar from "../components/navbar";

const faqs = [
  {
    question: "How long does an interior design project take?",
    answer:
      "Most projects take between 4 to 12 weeks depending on the size, scope, and complexity of the space.",
  },
  {
    question: "Do you work on both homes and offices?",
    answer:
      "Yes. Luxora designs residential homes, apartments, offices, lounges, and lifestyle spaces.",
  },
  {
    question: "Can I book only a consultation?",
    answer:
      "Yes. You can book a consultation for design direction, space planning, colour advice, and styling guidance.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#080705] text-white">
      <Navbar />

      {/* Hero */}
      <section className="px-5 pb-20 pt-32 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1200px] text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
            Contact Luxora
          </p>

          <h1 className="mx-auto max-w-5xl font-serif text-5xl leading-tight text-[#f5e6c8] md:text-7xl">
            Let’s Create a Space That Feels Beautiful, Functional & Timeless.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/60 md:text-lg">
            Whether you’re redesigning a home, styling an apartment, or creating
            a premium workspace, we’d love to hear about your vision.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="px-5 pb-20 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-3">
          {[
            {
              icon: Phone,
              title: "Phone",
              text: "+234 903 706 0290",
            },
            {
              icon: Mail,
              title: "Email",
              text: "hello@luxora.studio",
            },
            {
              icon: MapPin,
              title: "Studio",
              text: "Lagos, Nigeria",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#c6a15b]/50"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#c6a15b]/40 text-[#c6a15b] group-hover:bg-[#c6a15b] group-hover:text-black">
                  <Icon size={24} />
                </div>

                <h2 className="mt-8 font-serif text-3xl text-[#f5e6c8]">
                  {item.title}
                </h2>

                <p className="mt-3 text-white/60">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form + Booking */}
      <section className="bg-[#f7f1e8] px-5 py-24 text-black md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a27b3f]">
              Book Appointment
            </p>

            <h2 className="mt-5 font-serif text-5xl">
              Start with a consultation.
            </h2>

            <p className="mt-6 leading-8 text-black/60">
              Tell us about your space, your style, your timeline, and what you
              want to achieve. Our team will review your request and respond
              with the next steps.
            </p>

            <div className="mt-10 space-y-5">
              {["Design Consultation", "Space Planning", "Full Interior Styling"].map(
                (item) => (
                  <div key={item} className="border-b border-black/10 pb-5">
                    <p className="font-serif text-2xl">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>

          <form className="bg-white p-6 shadow-sm md:p-10">
            <div className="grid gap-5 md:grid-cols-2">
              <input
                type="text"
                placeholder="Full name"
                className="border border-black/10 px-5 py-4 outline-none transition focus:border-[#a27b3f]"
              />

              <input
                type="email"
                placeholder="Email address"
                className="border border-black/10 px-5 py-4 outline-none transition focus:border-[#a27b3f]"
              />
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <input
                type="tel"
                placeholder="Phone number"
                className="border border-black/10 px-5 py-4 outline-none transition focus:border-[#a27b3f]"
              />

              <select className="border border-black/10 px-5 py-4 outline-none transition focus:border-[#a27b3f]">
                <option>Project Type</option>
                <option>Residential Interior</option>
                <option>Office Design</option>
                <option>Apartment Styling</option>
                <option>Consultation Only</option>
              </select>
            </div>

            <textarea
              rows={7}
              placeholder="Tell us about your project..."
              className="mt-5 w-full resize-none border border-black/10 px-5 py-4 outline-none transition focus:border-[#a27b3f]"
            />

            <button
              type="button"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#080705] px-8 py-4 font-semibold text-white transition hover:bg-[#c6a15b] hover:text-black"
            >
              Submit Request
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="px-5 py-24 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#c6a15b]">
              Visit Our Studio
            </p>

            <h2 className="mt-4 font-serif text-5xl text-[#f5e6c8]">
              Find us in Lagos.
            </h2>
          </div>

          <div className="overflow-hidden border border-white/10">
            <iframe
              title="Luxora Studio Location"
              src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f7f1e8] px-5 py-24 text-black md:px-8 lg:px-12">
        <div className="mx-auto max-w-[900px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a27b3f]">
              FAQ
            </p>

            <h2 className="mt-4 font-serif text-5xl">
              Questions before we begin?
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border border-black/10 bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="font-serif text-xl">{faq.question}</span>
                  <ChevronDown
                    className={`transition ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <p className="px-6 pb-6 leading-7 text-black/60">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer with Newsletter */}
      <footer className="bg-[#080705] px-5 py-16 text-white md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="font-serif text-4xl text-[#c6a15b]">LUXORA</h2>

            <p className="mt-5 max-w-xl leading-8 text-white/55">
              Premium interior design studio creating warm, elegant, and
              timeless spaces for modern living.
            </p>

            <p className="mt-8 text-sm text-white/40">
              © {new Date().getFullYear()} Luxora Studio. All rights reserved.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-[#f5e6c8]">
              Join our design newsletter
            </h3>

            <p className="mt-3 text-sm text-white/50">
              Get interior styling tips, design inspiration, and studio updates.
            </p>

            <div className="mt-6 flex gap-3">
              <input
                type="email"
                placeholder="Email address"
                className="min-w-0 flex-1 border border-white/10 bg-white/[0.03] px-5 py-4 outline-none focus:border-[#c6a15b]"
              />

              <button className="bg-[#c6a15b] px-6 font-semibold text-black">
                <ArrowUpRight />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}