"use client";

import { Phone, Building2, Home, Handshake, Send } from "lucide-react";
import { useState } from "react";
import ChatWidget from "@/components/ChatWidget";

export default function HomePage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    inquiryType: "housing",
    preferredContactMethod: "phone",
    timeline: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setForm({
        fullName: "",
        phone: "",
        email: "",
        inquiryType: "housing",
        preferredContactMethod: "phone",
        timeline: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <section className="relative overflow-hidden bg-[linear-gradient(rgba(15,23,15,0.72),rgba(15,23,15,0.56)),url('/hero.jpg')] bg-cover bg-center">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-stone-200">Winslow, Maine</p>
              <h1 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                Faith Hill Holdings LLC
              </h1>
            </div>
            <a
              href={`tel:${process.env.NEXT_PUBLIC_PHONE || "(207) 555-0148"}`}
              className="hidden rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur md:inline-flex"
            >
              <Phone className="mr-2 h-4 w-4" />
              {process.env.NEXT_PUBLIC_PHONE || "(207) 555-0148"}
            </a>
          </div>

          <div className="mt-20 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-stone-200">
              Affordable Housing • Commercial Space • Local Investment
            </p>
            <h2 className="mt-5 text-5xl font-semibold leading-tight text-white md:text-7xl md:leading-[1.02]">
              Professional property opportunities with a strong local foundation.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-200 md:text-lg">
              Faith Hill Holdings LLC provides affordable housing and commercial space for small
              businesses in Winslow and across Central Maine.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#intake"
                className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-900"
              >
                Submit an Inquiry
              </a>
              <a
                href={`tel:${process.env.NEXT_PUBLIC_PHONE || "(207) 555-0148"}`}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur"
              >
                Call a Receptionist
              </a>
            </div>

            <p className="mt-6 text-sm text-stone-200">
              A receptionist will pick up your call right away.
            </p>
          </div>
        </div>
      </section>

      <section className="-mt-10 relative z-10 mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 md:px-10">
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <Home className="h-8 w-8 text-green-800" />
          <h3 className="mt-4 text-2xl font-semibold">Housing</h3>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Reach out about available or upcoming housing opportunities.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <Building2 className="h-8 w-8 text-green-800" />
          <h3 className="mt-4 text-2xl font-semibold">Commercial Space</h3>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Tell us what kind of business space you are looking for.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-xl">
          <Handshake className="h-8 w-8 text-green-800" />
          <h3 className="mt-4 text-2xl font-semibold">Partnerships</h3>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Start a conversation about local development and investment opportunities.
          </p>
        </div>
      </section>

<section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
  <div className="mb-12">
    <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
      Local Properties
    </p>
    <h3 className="mt-4 text-4xl font-semibold md:text-5xl">
      Affordable housing and commercial opportunities in Central Maine
    </h3>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

    <div className="overflow-hidden rounded-3xl shadow-lg">
      <img src="/dock.jpg" className="h-64 w-full object-cover" />
      <div className="bg-white p-6">
        <h4 className="text-xl font-semibold">Waterfront Access</h4>
        <p className="mt-2 text-sm text-stone-600">
          Scenic Maine waterfront properties with development potential.
        </p>
      </div>
    </div>

    <div className="overflow-hidden rounded-3xl shadow-lg">
      <img src="/shoreline.jpg" className="h-64 w-full object-cover" />
      <div className="bg-white p-6">
        <h4 className="text-xl font-semibold">Residential Opportunities</h4>
        <p className="mt-2 text-sm text-stone-600">
          Affordable housing projects supporting local families and growth.
        </p>
      </div>
    </div>

    <div className="overflow-hidden rounded-3xl shadow-lg">
      <img src="/winter.jpg" className="h-64 w-full object-cover" />
      <div className="bg-white p-6">
        <h4 className="text-xl font-semibold">Year-Round Properties</h4>
        <p className="mt-2 text-sm text-stone-600">
          Maine investment properties designed for long-term sustainability.
        </p>
      </div>
    </div>

    <div className="overflow-hidden rounded-3xl shadow-lg">
      <img src="/office.jpg" className="h-64 w-full object-cover" />
      <div className="bg-white p-6">
        <h4 className="text-xl font-semibold">Commercial Space</h4>
        <p className="mt-2 text-sm text-stone-600">
          Space for local entrepreneurs and small businesses.
        </p>
      </div>
    </div>

  </div>
</section>

      <section id="intake" className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:px-10">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Inquiry Form</p>
          <h3 className="mt-4 text-4xl font-semibold md:text-5xl">
            Tell us what you need and we’ll route it the right way.
          </h3>
          <p className="mt-6 text-base leading-8 text-stone-600">
            This intake form is built to support housing inquiries, commercial space requests,
            partnership conversations, and general questions.
          </p>

          <div className="mt-8 rounded-3xl bg-stone-900 p-6 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-300">Call Now</p>
            <a
              href={`tel:${process.env.NEXT_PUBLIC_PHONE || "(207) 555-0148"}`}
              className="mt-3 block text-3xl font-semibold"
            >
              {process.env.NEXT_PUBLIC_PHONE || "(207) 555-0148"}
            </a>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              A receptionist will pick up your call right away and help direct your inquiry.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl bg-white p-8 shadow-xl">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">Full Name</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Inquiry Type</label>
              <select
                name="inquiryType"
                value={form.inquiryType}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
              >
                <option value="housing">Housing</option>
                <option value="commercial">Commercial Space</option>
                <option value="partnership">Partnership</option>
                <option value="general">General</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Preferred Contact</label>
              <select
                name="preferredContactMethod"
                value={form.preferredContactMethod}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
              >
                <option value="phone">Phone</option>
                <option value="text">Text</option>
                <option value="email">Email</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">Timeline</label>
              <input
                name="timeline"
                value={form.timeline}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
                placeholder="Immediately / 30 days / Exploring"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                className="min-h-[140px] w-full rounded-2xl border border-stone-300 px-4 py-3"
                placeholder="Tell us what you need..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-stone-900 px-5 py-4 text-sm font-semibold text-white"
          >
            <Send className="mr-2 h-4 w-4" />
            {status === "submitting" ? "Submitting..." : "Submit Inquiry"}
          </button>

          {status === "success" && (
            <p className="mt-4 text-sm text-green-700">Your inquiry was submitted successfully.</p>
          )}

          {status === "error" && (
            <p className="mt-4 text-sm text-red-700">Something went wrong. Please try again.</p>
          )}
        </form>
      </section>
<ChatWidget />   
 </main>
  );
}