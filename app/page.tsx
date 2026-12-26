"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
  Building2,
  Home,
  Handshake,
  Send,
} from "lucide-react";
import { useState } from "react";
import ChatWidget from "@/components/ChatWidget";

export default function HomePage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    inquiryType: "housing",
    preferredContactMethod: "phone",
    timeline: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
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
    <main className="site-home" id="top">
      <header className="site-header">
        <a
          href="#top"
          className="brand-lockup"
          aria-label="Faith Hill Holdings home"
        >
          <Image src="/brand/fhh-monogram.svg" width={56} height={56} alt="" />
          <span>
            Faith Hill Holdings<small>LLC · CENTRAL MAINE</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#opportunities">What we do</a>
          <a href="#properties">Our properties</a>
          <a href="#intake" className="nav-contact">
            Let’s connect <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> ROOTED IN WINSLOW, MAINE
          </p>
          <h1>
            A place to live.
            <br />
            Room to grow.
            <br />
            <em>A future here.</em>
          </h1>
          <p className="hero-description">
            Affordable homes, spaces for small businesses, and local investment
            opportunities. Building what’s next, right here in Central Maine.
          </p>
          <div className="hero-actions">
            <a href="#intake" className="button button-gold">
              Find your opportunity <ArrowUpRight size={18} />
            </a>
            <a href="#properties" className="text-link">
              Explore our properties <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-location">
            <MapPin size={16} /> Winslow &amp; Central Maine{" "}
            <span>Local roots. Long-term vision.</span>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/dock.jpg"
            alt="A quiet Maine waterfront with a wooden dock and tree-lined shore"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className="photo-caption">
            <span>THE PLACE WE CALL HOME</span>
            <p>
              Invested in Maine.
              <br />
              Invested in its people.
            </p>
          </div>
          <span className="photo-index">01 / CENTRAL MAINE</span>
        </div>
      </section>

      <section
        id="opportunities"
        className="opportunities-section section-shell"
      >
        <div className="section-intro">
          <p className="eyebrow">A STRONG LOCAL FOUNDATION</p>
          <h2>
            Good spaces.
            <br />
            <em>Greater possibilities.</em>
          </h2>
          <p>
            Whether you’re looking for a home, a place for your business, or a
            local partnership, the next step starts with a conversation.
          </p>
        </div>
        <div className="opportunity-list">
          {[
            {
              icon: Home,
              number: "01",
              title: "A home in your community",
              body: "Explore affordable housing and upcoming residential opportunities.",
              type: "housing",
            },
            {
              icon: Building2,
              number: "02",
              title: "Space for your next chapter",
              body: "Find room for your small business to take root and grow.",
              type: "commercial",
            },
            {
              icon: Handshake,
              number: "03",
              title: "Build something together",
              body: "Connect about local development and investment partnerships.",
              type: "partnership",
            },
          ].map(({ icon: Icon, number, title, body, type }) => (
            <a
              key={type}
              href="#intake"
              className="opportunity-row"
              onClick={() =>
                setForm((prev) => ({ ...prev, inquiryType: type }))
              }
            >
              <span className="opportunity-icon">
                <Icon size={24} strokeWidth={1.4} />
              </span>
              <div>
                <span className="item-number">{number}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <ArrowUpRight size={22} />
            </a>
          ))}
        </div>
      </section>

      <section id="properties" className="properties-section section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR CORNER OF MAINE</p>
            <h2>
              Local places.
              <br />
              <em>Lasting potential.</em>
            </h2>
          </div>
          <p>
            A closer look at the places and possibilities that shape our work in
            Central Maine. Contact us for current availability.
          </p>
        </div>
        <div className="property-grid">
          {[
            {
              src: "/dock.jpg",
              alt: "Wooden dock extending into a Maine waterfront",
              category: "WATERFRONT",
              title: "A connection to the water",
              body: "Waterfront access and room to imagine what comes next.",
            },
            {
              src: "/office.jpg",
              alt: "Commercial property space in Central Maine",
              category: "COMMERCIAL",
              title: "Made for local business",
              body: "Space for entrepreneurs, ideas, and everyday enterprise.",
            },
            {
              src: "/shoreline.jpg",
              alt: "Sunlight across a rocky Maine shoreline",
              category: "LOCAL LANDSCAPE",
              title: "Rooted in the community",
              body: "The natural setting that makes Central Maine a place to call home.",
            },
            {
              src: "/winter.jpg",
              alt: "Maine property landscape in winter",
              category: "YEAR-ROUND",
              title: "A long-term perspective",
              body: "Exploring the potential of Maine through every season.",
            },
          ].map((property) => (
            <article className="property-card" key={property.src}>
              <a
                href="#intake"
                aria-label={`Inquire about ${property.category.toLowerCase()} opportunities`}
              >
                <div className="property-image">
                  <Image
                    src={property.src}
                    alt={property.alt}
                    fill
                    sizes="(max-width: 650px) 100vw, 50vw"
                  />
                  <span className="property-category">{property.category}</span>
                  <span className="property-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className="property-description">
                  <h3>{property.title}</h3>
                  <p>{property.body}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="local-statement">
        <p className="eyebrow">LOCAL ROOTS. LONG-TERM VISION.</p>
        <h2>
          More than property.
          <br />
          <em>A stake in our community.</em>
        </h2>
        <p>
          Our focus is simple: housing, small business, and thoughtful local
          investment in Winslow and across Central Maine.
        </p>
        <a href="#intake" className="text-link">
          Start a conversation <ArrowUpRight size={18} />
        </a>
      </section>

      <section id="intake" className="intake-section section-shell">
        <div className="intake-copy">
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>
            Your next chapter
            <br />
            <em>starts here.</em>
          </h2>
          <p>
            Tell us a little about what you’re looking for. We’ll help direct
            your inquiry to the right place.
          </p>
          <div className="contact-note">
            <MapPin size={21} />
            <div>
              <strong>Winslow &amp; Central Maine</strong>
              <p>Housing · Commercial space · Partnerships</p>
            </div>
          </div>
          {process.env.NEXT_PUBLIC_PHONE && (
            <a
              className="contact-note"
              href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}
            >
              <Phone size={21} />
              <div>
                <strong>{process.env.NEXT_PUBLIC_PHONE}</strong>
                <p>Prefer a conversation? Give us a call.</p>
              </div>
            </a>
          )}
          <button
            type="button"
            className="inline-chat-button"
            onClick={() => setChatOpen(true)}
            aria-haspopup="dialog"
            aria-controls="support-chat"
          >
            <MessageCircle size={19} aria-hidden="true" /> Ask a question{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <div className="next-steps">
            <span className="eyebrow">WHAT HAPPENS NEXT</span>
            <p>
              <span>01</span> Share your interests and preferred contact method.
            </p>
            <p>
              <span>02</span> We’ll review your inquiry and follow up.
            </p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="inquiry-form">
          <div className="form-fields">
            <div className="field-wide">
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium"
              >
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                autoComplete="name"
                value={form.fullName}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                autoComplete="email"
                type="email"
                value={form.email}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
              />
            </div>

            <div>
              <label
                htmlFor="inquiryType"
                className="mb-2 block text-sm font-medium"
              >
                Inquiry Type
              </label>
              <select
                id="inquiryType"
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
              <label
                htmlFor="preferredContactMethod"
                className="mb-2 block text-sm font-medium"
              >
                Preferred Contact
              </label>
              <select
                id="preferredContactMethod"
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

            <div className="field-wide">
              <label
                htmlFor="timeline"
                className="mb-2 block text-sm font-medium"
              >
                Timeline
              </label>
              <input
                id="timeline"
                name="timeline"
                value={form.timeline}
                onChange={onChange}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3"
                placeholder="Immediately / 30 days / Exploring"
              />
            </div>

            <div className="field-wide">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium"
              >
                Message
              </label>
              <textarea
                id="message"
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
            disabled={status === "submitting"}
            className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-stone-900 px-5 py-4 text-sm font-semibold text-white"
          >
            <Send className="mr-2 h-4 w-4" />
            {status === "submitting" ? "Submitting..." : "Submit Inquiry"}
          </button>

          {status === "success" && (
            <p role="status" className="mt-4 text-sm text-green-700">
              Your inquiry was submitted successfully.
            </p>
          )}

          {status === "error" && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              We couldn’t send your inquiry. Please try again later or use the
              chat to get in touch.
            </p>
          )}
        </form>
      </section>
      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand-lockup" href="#top">
            <Image
              src="/brand/fhh-monogram.svg"
              width={50}
              height={50}
              alt=""
            />
            <span>
              Faith Hill Holdings<small>LLC · CENTRAL MAINE</small>
            </span>
          </a>
          <p>
            Local roots.
            <br />
            Lasting possibilities.
          </p>
          <div className="footer-links">
            <button
              type="button"
              className="text-link"
              onClick={() => setChatOpen(true)}
              aria-haspopup="dialog"
              aria-controls="support-chat"
            >
              <MessageCircle size={17} aria-hidden="true" /> Ask a question
            </button>
            <a href="#top" className="text-link">
              Back to top <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Faith Hill Holdings LLC</span>
          <span>Winslow, Maine</span>
        </div>
      </footer>
      <ChatWidget open={chatOpen} onOpenChange={setChatOpen} />
    </main>
  );
}
