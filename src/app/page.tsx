"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Award,
  CheckCircle2,
  Hammer,
  Menu,
  Paintbrush,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Photos", href: "#photos" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Interior / Exterior Trim",
    description:
      "Crown molding, baseboards, window casings, door trim, exterior fascia repairs, and detailed finish work.",
    icon: Hammer,
  },
  {
    title: "Door Repair & Installation",
    description:
      "Bifold doors, entry doors, interior passage doors, hinge alignment, hardware replacement, and latch repair.",
    icon: ShieldCheck,
  },
  {
    title: "Cedar & Composite Decks",
    description:
      "Custom deck construction, board replacement, railing repair, staining, weather sealing, and maintenance.",
    icon: Award,
  },
  {
    title: "Painting & Home Repairs",
    description:
      "Interior painting, exterior touch-ups, drywall patches, light carpentry, maintenance, and general home repairs.",
    icon: Paintbrush,
  },
];

const projectImages = [
  {
    src: "https://static.wixstatic.com/media/aed606_a8dbfe31815342248a67b6a4f6f894cb~mv2.jpg/v1/fill/w_460,h_700,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/aed606_a8dbfe31815342248a67b6a4f6f894cb~mv2.jpg",
    title: "Remodel & Door Repair",
  },
  {
    src: "https://static.wixstatic.com/media/aed606_bc94d6bcd1c34fa7ad5a67c9d50b1340~mv2.jpg/v1/crop/x_0,y_214,w_960,h_746/fill/w_630,h_468,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/deck.jpg",
    title: "Cedar Deck Project",
  },
  {
    src: "https://static.wixstatic.com/media/aed606_71fee034986d400b9f431ad30973f492~mv2.jpg/v1/crop/x_0,y_16,w_635,h_926/fill/w_478,h_700,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/aed606_71fee034986d400b9f431ad30973f492~mv2.jpg",
    title: "Bifold Door Repair",
  },
  {
    src: "https://static.wixstatic.com/media/aed606_289ea2508fa04dca9d75a36ec5886a13~mv2.jpg/v1/fill/w_366,h_468,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/deck.jpg",
    title: "Composite Deck Build",
  },
  {
    src: "https://static.wixstatic.com/media/aed606_b73c27f4c548469298d7169062a11b83~mv2.jpg/v1/fill/w_460,h_700,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/aed606_b73c27f4c548469298d7169062a11b83~mv2.jpg",
    title: "Living Room Painting",
  },
  {
    src: "https://static.wixstatic.com/media/aed606_fe6c1a55841a477ea4adf2834cfc275b~mv2_d_4032_3024_s_4_2.jpg/v1/fill/w_622,h_468,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/20180928_152911.jpg",
    title: "Cedar Deck Framing",
  },
];

export default function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="flex items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#0B1238] shadow-sm">
              <Image
                src="https://static.wixstatic.com/media/aed606_14e30dd6b7fe4b849e69d0b231a35c62~mv2.jpg/v1/fill/w_392,h_392,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Professional%20Homes%20Services%20Logo.jpg"
                alt="Perfect Pro Homes logo"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-base font-black uppercase tracking-tight text-[#0B1238]">Perfect Pro Homes</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                Reliability, Value, On Time Service
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700">
                {link.label}
              </a>
            ))}
            <a
              href="tel:+16303850058"
              className="rounded-full bg-[#0B1238] px-4 py-2 text-sm font-black text-[#77ED02] transition hover:bg-emerald-700 hover:text-white"
            >
              630-385-0058
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-slate-300 p-2 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="space-y-3 border-t border-slate-200 px-4 py-4 md:hidden">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block text-sm font-semibold text-slate-700">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative isolate overflow-hidden bg-[#0B1238]">
          <div className="absolute inset-x-0 top-0 h-36 opacity-50">
            <Image
              src="https://static.wixstatic.com/media/32be9c9f4486462f97e19ee29624d251.jpg/v1/crop/x_0,y_453,w_3000,h_1095/fill/w_1960,h_220,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/32be9c9f4486462f97e19ee29624d251.jpg"
              alt="Wood craftsmanship banner"
              fill
              priority
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center md:py-28">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#77ED02]/40 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#77ED02]">
                <ShieldCheck className="h-4 w-4" /> Fully Registered & Insured
              </p>
              <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">
                Professional Home Services in Big Rock, IL
              </h1>
              <p className="max-w-xl text-slate-200">
                Specializing in carpentry, interior/exterior finishing, and maintenance/repair services. Proudly serving Big Rock, Hinckley, Yorkville, and the surrounding area.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="rounded-full bg-[#77ED02] px-5 py-2.5 font-black text-black transition hover:bg-lime-300">
                  Get Free Quote
                </a>
                <a href="#photos" className="rounded-full border border-white/30 px-5 py-2.5 font-bold text-white transition hover:bg-white/10">
                  View Work
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white p-6 shadow-2xl">
              <h2 className="text-xl font-black uppercase text-[#0B1238]">Craftsmanship You Can Trust</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                My mission is to provide reliability, value, and on-time service. Every repair, deck, trim detail, and finish project is handled with care and attention to detail.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <Hammer className="mb-2 h-6 w-6 text-emerald-700" />
                  <p className="text-sm font-black text-[#0B1238]">Carpentry & Trim</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <Sparkles className="mb-2 h-6 w-6 text-emerald-700" />
                  <p className="text-sm font-black text-[#0B1238]">Repair & Finish</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="grid gap-10 md:grid-cols-[0.75fr_1.25fr] md:items-center">
            <div className="relative h-96 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <Image
                src="https://static.wixstatic.com/media/aed606_07c0483446534f9498cfd10aae3ecf02~mv2.jpg/v1/crop/x_971,y_0,w_598,h_900/fill/w_384,h_580,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/josh3.jpg"
                alt="Josh, owner of Perfect Pro Homes"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="text-sm font-black uppercase tracking-wider text-emerald-700">About Perfect Pro Homes</p>
              <h2 className="text-3xl font-black text-[#0B1238] md:text-4xl">Owned & Operated Locally by Josh</h2>
              <p className="text-slate-600">
                Professional Home Services is owned and operated in Big Rock, IL. With a passion for the trade industry, Perfect Pro Homes helps homeowners with dependable carpentry, repairs, finishing work, deck projects, and maintenance.
              </p>
              <div className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                {[
                  "Big Rock, IL",
                  "Yorkville, IL",
                  "Hinckley, IL",
                  "Plano & Sandwich",
                  "Sugar Grove",
                  "North Aurora",
                ].map((area) => (
                  <div key={area} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="font-semibold">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-50 py-16">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="mb-8">
              <p className="text-sm font-black uppercase tracking-wider text-emerald-700">Our Services</p>
              <h2 className="mt-2 text-3xl font-black text-[#0B1238] md:text-4xl">Carpentry, Repairs, Decks & Finishing</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                    <div className="mb-4 inline-flex rounded-lg bg-emerald-100 p-3 text-emerald-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-black text-[#0B1238]">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="photos" className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="mb-8">
            <p className="text-sm font-black uppercase tracking-wider text-emerald-700">Some Of Our Work</p>
            <h2 className="mt-2 text-3xl font-black text-[#0B1238] md:text-4xl">Project Photos</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {projectImages.map((item) => (
              <figure key={item.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative h-72">
                  <Image src={item.src} alt={item.title} fill unoptimized className="object-cover transition duration-300 hover:scale-105" />
                </div>
                <figcaption className="border-t border-slate-100 p-4 text-sm font-black text-[#0B1238]">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-slate-50 py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-black uppercase tracking-wider text-emerald-700">Contact Info</p>
              <h2 className="mt-2 text-3xl font-black text-[#0B1238]">Thinking About Your Next Project?</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Call Perfect Pro Homes or send a quick request to discuss carpentry, trim, doors, decks, painting, and general home repairs.
              </p>
              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <a href="tel:+16303850058" className="flex items-center gap-3 font-bold hover:text-emerald-700">
                  <Phone className="h-4 w-4 text-emerald-600" /> 630-385-0058
                </a>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> Fully Registered and Insured
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4 text-emerald-600" /> Big Rock, Hinckley, Yorkville & Surrounding Areas
                </div>
              </div>
            </aside>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Perfect Pro Homes. All rights reserved.</p>
          <p>Carpenter Contractor Handyman • Big Rock & Yorkville, IL</p>
        </div>
      </footer>
    </div>
  );
}
