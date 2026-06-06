import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const { identity } = portfolioData;
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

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
      setShowForm(false);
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
      className="max-w-[700px] mx-auto py-20 md:py-28 px-6 md:px-12 lg:px-16 text-center"
    >
      <p className="font-mono text-green text-sm md:text-base mb-3">
        04. What&apos;s Next?
      </p>
      <h2 className="text-4xl md:text-5xl font-bold text-lightest-slate mb-6">
        Get In Touch
      </h2>
      <p className="text-slate text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-3">
        Thank you for taking the time to review my work. If you are looking for
        a senior front-end architect or UI engineering lead to help shape your
        next product, dashboard, or design system, I would be glad to have a
        conversation.
      </p>
      <p className="text-slate text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
        Whether it is a role, a collaboration or simply a hello — I read every
        message personally and will respond within one business day.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={`mailto:${identity.email}`}
          data-testid="contact-say-hello"
          className="btn-primary btn-primary-lg"
        >
          Say Hello
        </a>
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          data-testid="contact-form-toggle"
          className="text-sm font-mono text-light-slate hover:text-green transition-colors"
        >
          {showForm ? "Hide form" : "or send a quick message →"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={onSubmit}
          data-testid="contact-form"
          className="mt-10 bg-light-navy/60 border border-lightest-navy/60 rounded p-6 md:p-8 text-left"
        >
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
      )}
    </section>
  );
}
