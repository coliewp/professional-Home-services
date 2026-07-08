"use client";

import { Phone, MapPin, ShieldCheck, Clock } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleNav = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B1238] text-white pt-12 pb-8 border-t-4 border-[#77ED02]">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1: Business Profile */}
        <div>
          <h2 className="text-xl font-black tracking-tight text-[#77ED02] uppercase mb-3">
            PERFECT PRO HOMES
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            Professional Home Services owned and operated in Big Rock, IL. Specializing in carpentry, interior/exterior finishing, and repair services.
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-white/10 p-2.5 rounded border border-white/10">
            <ShieldCheck className="w-5 h-5 text-[#77ED02] flex-shrink-0" />
            <span>Fully Registered & Insured Carpenter Contractor</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-white border-b border-gray-700 pb-2 mb-3">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {["home", "about", "services", "photos", "blog", "faq", "contact"].map((item) => (
              <li key={item}>
                <button
                  onClick={() => handleNav(item)}
                  className="hover:text-[#77ED02] transition-colors capitalize text-left flex items-center gap-1.5"
                >
                  <span className="text-[#77ED02]">›</span> {item === "faq" ? "FAQ" : item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Service Areas */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-white border-b border-gray-700 pb-2 mb-3">
            Service Areas
          </h3>
          <div className="text-sm text-gray-300 space-y-2">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#77ED02] mt-0.5 flex-shrink-0" />
              <span>Big Rock, IL 60511</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#77ED02] mt-0.5 flex-shrink-0" />
              <span>Yorkville, IL 60560</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#77ED02] mt-0.5 flex-shrink-0" />
              <span>Hinckley, Plano, Sandwich, Sugar Grove, North Aurora & Surrounding</span>
            </div>
          </div>
        </div>

        {/* Col 4: Contact & Hours */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-white border-b border-gray-700 pb-2 mb-3">
            Contact Us
          </h3>
          <a
            href="tel:6303850058"
            className="flex items-center gap-2 text-xl font-extrabold text-[#77ED02] hover:underline mb-3"
          >
            <Phone className="w-5 h-5 text-[#77ED02]" />
            630-385-0058
          </a>
          <div className="flex items-start gap-2 text-sm text-gray-300 mb-4">
            <Clock className="w-4 h-4 text-[#77ED02] mt-0.5 flex-shrink-0" />
            <div>
              <p>Mon - Fri: 7:00 AM - 6:00 PM</p>
              <p>Sat: By Appointment</p>
            </div>
          </div>
          <button
            onClick={() => handleNav("contact")}
            className="w-full py-2.5 bg-[#77ED02] hover:bg-lime-400 text-black font-extrabold text-xs uppercase tracking-wider rounded transition"
          >
            Request Free Estimate
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
        <p>© {new Date().getFullYear()} Perfect Pro Homes. All rights reserved.</p>
        <p className="text-gray-400">
          Carpenter Contractor Handyman • Yorkville, Big Rock & Fox Valley IL
        </p>
      </div>
    </footer>
  );
}
