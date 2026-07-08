"use client";

import { useState } from "react";
import { Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
      <div className="mb-6 border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black uppercase text-[#0B1238] sm:text-3xl">
          Contact Us & Get a Free Quote
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Have a project in mind? Fill out the form below or call{" "}
          <a href="tel:+16303850058" className="font-bold text-emerald-700 hover:underline">
            630-385-0058
          </a>
          .
        </p>
      </div>

      {submitted ? (
        <div className="my-6 rounded-lg border border-emerald-300 bg-emerald-50 p-6 text-center">
          <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-600" />
          <h3 className="text-xl font-bold text-emerald-900">Thank You!</h3>
          <p className="mt-2 text-sm text-emerald-800">
            Your request has been received. Perfect Pro Homes will contact you shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded bg-emerald-600 px-6 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="John Smith"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="john@example.com"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="(630) 385-0058"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                City / Address
              </label>
              <input
                type="text"
                name="address"
                placeholder="Big Rock, Yorkville, Hinckley, etc."
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Service Needed
            </label>
            <select
              name="serviceRequested"
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="Carpentry and Trim">Carpentry and Trim</option>
              <option value="Door Repair and Installation">Door Repair and Installation</option>
              <option value="Deck Building and Repair">Deck Building and Repair</option>
              <option value="Painting and Staining">Painting and Staining</option>
              <option value="Home Maintenance and Repairs">Home Maintenance and Repairs</option>
              <option value="Other / Free Estimate">Other / Free Estimate</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Project Details <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Describe your project, timeline, or questions..."
              className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded bg-[#0B1238] py-3 text-sm font-black uppercase tracking-wider text-[#77ED02] shadow transition hover:bg-emerald-700 hover:text-white"
          >
            <Send className="h-4 w-4" />
            <span>Send Request</span>
          </button>
        </form>
      )}

      <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 text-xs text-slate-600 sm:grid-cols-3">
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 flex-shrink-0 text-emerald-600" />
          <span>Call or Text: 630-385-0058</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 flex-shrink-0 text-emerald-600" />
          <span>Big Rock, IL & Fox Valley</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 flex-shrink-0 text-emerald-600" />
          <span>Fast Quote Response</span>
        </div>
      </div>
    </div>
  );
}
