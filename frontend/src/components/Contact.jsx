import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  EnvelopeSimple,
  Phone,
  LinkedinLogo,
  GithubLogo,
  MapPin,
  PaperPlaneTilt,
} from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const { identity } = portfolioData;
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message received. I'll be in touch soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const msg =
        err?.response?.data?.detail?.[0]?.msg ||
        err?.response?.data?.detail ||
        "Something went wrong. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Could not send the message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      aria-label="Contact"
      className="mb-12 scroll-mt-16 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lightest-slate lg:sr-only">
          Contact
        </h2>
      </div>

      <div>
        <p className="font-mono text-sm text-green mb-3">04. Let&apos;s Connect</p>
        <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate mb-4">
          Get In Touch
        </h2>
        <p className="text-slate text-base leading-relaxed max-w-xl mb-4">
          Thank you for taking the time to review my work. If you are looking for
          a senior front-end architect or UI engineering lead to help shape your
          next product, dashboard, or design system, I would be glad to have a
          conversation.
        </p>
        <p className="text-slate text-base leading-relaxed max-w-xl mb-8">
          Feel free to reach out using the details below, or send a quick note
          through the form — I read every message personally and will respond
          within one business day.
        </p>

        {/* Contact links */}
        <ul className="space-y-4 mb-10">
          <li className="flex items-center gap-3">
            <EnvelopeSimple size={18} className="text-green" />
            <a
              href={`mailto:${identity.email}`}
              data-testid="contact-email"
              className="inline-link text-sm"
            >
              {identity.email}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={18} className="text-green" />
            <a
              href={`tel:${identity.phone.replace(/\s+/g, "")}`}
              data-testid="contact-phone"
              className="inline-link text-sm"
            >
              {identity.phone}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <LinkedinLogo size={18} className="text-green" />
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-linkedin"
              className="inline-link text-sm"
            >
              /in/RamyadeviVijaykumar
            </a>
          </li>
          <li className="flex items-center gap-3">
            <GithubLogo size={18} className="text-green" />
            <a
              href={identity.github}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-github"
              className="inline-link text-sm"
            >
              /Ramyavijaykumar
            </a>
          </li>
          <li className="flex items-center gap-3">
            <MapPin size={18} className="text-green" />
            <span className="text-light-slate text-sm">{identity.location}</span>
          </li>
        </ul>

        {/* Form */}
        <form
          onSubmit={onSubmit}
          data-testid="contact-form"
          className="bg-light-navy/40 border border-lightest-navy/60 rounded p-6 md:p-8"
        >
          <h3 className="text-lightest-slate font-semibold text-lg mb-5">
            Send a quick message
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="field-label">Name</label>
              <input
                data-testid="contact-name-input"
                value={form.name}
                onChange={update("name")}
                placeholder="Your full name"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Email</label>
              <input
                data-testid="contact-email-input"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@company.com"
                className="field-input"
              />
            </div>
          </div>
          <div className="mb-5">
            <label className="field-label">Subject</label>
            <input
              data-testid="contact-subject-input"
              value={form.subject}
              onChange={update("subject")}
              placeholder="What is this about?"
              className="field-input"
            />
          </div>
          <div className="mb-6">
            <label className="field-label">Message</label>
            <textarea
              data-testid="contact-message-input"
              value={form.message}
              onChange={update("message")}
              rows={5}
              placeholder="Tell me about the role, team or project..."
              className="field-input resize-none"
            />
          </div>
          <button
            type="submit"
            data-testid="contact-submit"
            disabled={loading}
            className="btn-primary disabled:opacity-60"
          >
            {loading ? "Sending…" : "Send Message"}
            <PaperPlaneTilt size={14} weight="bold" />
          </button>
        </form>
      </div>
    </section>
  );
}
