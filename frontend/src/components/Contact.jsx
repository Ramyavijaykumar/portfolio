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
import Reveal from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const { identity, closing } = portfolioData;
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
      className="relative py-24 md:py-36 border-t border-[#D9D4C7]/60"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Closing */}
        <div className="grid grid-cols-12 gap-8 md:gap-16 mb-20 md:mb-28">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <span className="overline">{closing.overline}</span>
              <h2
                className="headline text-4xl md:text-5xl lg:text-6xl mt-6"
                dangerouslySetInnerHTML={{ __html: closing.headline }}
              />
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <Reveal delay={100}>
              <p className="text-lg md:text-xl leading-relaxed text-[#3a3a3a] font-light">
                {closing.body}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Form + Info */}
        <div className="grid grid-cols-12 gap-8 md:gap-16">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <span className="overline">Contact · 07</span>
              <h3 className="headline text-3xl md:text-4xl mt-3 mb-6">
                Let&apos;s talk about the next chapter.
              </h3>

              <ul className="space-y-5 mt-8">
                <li className="flex items-start gap-4">
                  <EnvelopeSimple size={20} className="text-olive mt-1" />
                  <a
                    href={`mailto:${identity.email}`}
                    data-testid="contact-email"
                    className="link-underline text-ink"
                  >
                    {identity.email}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Phone size={20} className="text-olive mt-1" />
                  <a
                    href={`tel:${identity.phone.replace(/\s+/g, "")}`}
                    data-testid="contact-phone"
                    className="link-underline text-ink"
                  >
                    {identity.phone}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <LinkedinLogo size={20} className="text-olive mt-1" />
                  <a
                    href={identity.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-linkedin"
                    className="link-underline text-ink"
                  >
                    /in/RamyadeviVijaykumar
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <GithubLogo size={20} className="text-olive mt-1" />
                  <a
                    href={identity.github}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-github"
                    className="link-underline text-ink"
                  >
                    /Ramyavijaykumar
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="text-olive mt-1" />
                  <span className="text-ink">{identity.location}</span>
                </li>
              </ul>

              <a
                href={identity.resumeFile}
                download
                data-testid="contact-resume-download"
                className="btn-secondary mt-10"
              >
                Download Resume (PDF)
              </a>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <Reveal delay={120}>
              <form
                onSubmit={onSubmit}
                data-testid="contact-form"
                className="bg-white border border-[#D9D4C7] p-8 md:p-10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <Field
                    label="Name"
                    testid="contact-name-input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your full name"
                  />
                  <Field
                    label="Email"
                    type="email"
                    testid="contact-email-input"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@company.com"
                  />
                </div>
                <Field
                  label="Subject"
                  testid="contact-subject-input"
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="What is this about?"
                  className="mb-6"
                />
                <div className="mb-6">
                  <label className="overline block mb-2">Message</label>
                  <textarea
                    data-testid="contact-message-input"
                    value={form.message}
                    onChange={update("message")}
                    rows={6}
                    placeholder="Tell me about the role, team or project..."
                    className="w-full bg-bone/50 border border-[#D9D4C7] px-4 py-3 text-ink font-sans text-base focus:outline-none focus:border-ink transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  data-testid="contact-submit"
                  disabled={loading}
                  className="btn-primary w-full md:w-auto disabled:opacity-60"
                >
                  {loading ? "Sending…" : "Send Message"}
                  <PaperPlaneTilt size={14} weight="bold" />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, testid, value, onChange, placeholder, type = "text", className = "" }) {
  return (
    <div className={className}>
      <label className="overline block mb-2">{label}</label>
      <input
        data-testid={testid}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-bone/50 border border-[#D9D4C7] px-4 py-3 text-ink font-sans text-base focus:outline-none focus:border-ink transition-colors"
      />
    </div>
  );
}
