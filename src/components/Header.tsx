"use client";

import Image from "next/image";
import { Phone, ShieldCheck, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "services", label: "SERVICES" },
    { id: "photos", label: "PHOTOS" },
    { id: "blog", label: "BLOG" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "CONTACT US" },
    { id: "leads", label: "LEADS ADMIN" },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      {/* Top Brand Bar */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo and Business Name */}
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => handleNavClick("home")}>
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#0B1238] shadow-md flex-shrink-0">
            <Image
              src="https://static.wixstatic.com/media/aed606_14e30dd6b7fe4b849e69d0b231a35c62~mv2.jpg/v1/fill/w_392,h_392,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Professional%20Homes%20Services%20Logo.jpg"
              alt="Professional Home Services Logo"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1238]">
              PERFECT PRO HOMES
            </h1>
            <p className="text-xs sm:text-sm font-semibold tracking-widest text-emerald-700 uppercase">
              Professional Home Services
            </p>
            <div className="flex items-center gap-1 text-xs text-gray-600 mt-0.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Fully Registered & Insured • Big Rock, IL</span>
            </div>
          </div>
        </div>

        {/* Tagline & Call Action */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <p className="text-xs sm:text-sm font-bold tracking-wider text-[#0B1238] uppercase">
            RELIABILITY, VALUE, ON TIME SERVICE
          </p>
          <a
            href="tel:6303850058"
            className="mt-1 flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0B1238] hover:text-emerald-600 transition-colors"
          >
            <Phone className="w-6 h-6 text-emerald-600 fill-emerald-100" />
            630-385-0058
          </a>
          <div className="flex items-center gap-3 mt-1.5">
            <a
              href="https://www.facebook.com/perfectprohomesolutions/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-1.5 bg-gray-100 hover:bg-[#1877F2] hover:text-white rounded-full text-gray-700 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/joshperfectpro/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-1.5 bg-gray-100 hover:bg-[#E4405F] hover:text-white rounded-full text-gray-700 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <button
              onClick={() => handleNavClick("contact")}
              className="ml-2 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-black bg-[#77ED02] hover:bg-lime-400 rounded shadow transition"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-[#0B1238] text-white">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 py-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-extrabold tracking-wider transition-colors uppercase border-b-2 ${
                    isActive
                      ? "text-[#77ED02] border-[#77ED02] bg-white/5"
                      : "text-gray-200 border-transparent hover:text-[#77ED02]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Service Area Pill */}
          <div className="hidden lg:block text-xs font-semibold text-lime-400 py-2">
            Big Rock • Hinckley • Yorkville • Plano • Sandwich
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center justify-between w-full py-2.5">
            <span className="text-sm font-bold uppercase tracking-wider text-[#77ED02]">
              {navItems.find((n) => n.id === activeTab)?.label || "MENU"}
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-white hover:text-[#77ED02] focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#070b24] border-t border-gray-800 px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2.5 text-sm font-extrabold tracking-wider uppercase rounded ${
                  activeTab === item.id
                    ? "bg-[#77ED02] text-black"
                    : "text-gray-200 hover:bg-white/10 hover:text-[#77ED02]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
