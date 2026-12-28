import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiCheck, FiAlertCircle, FiSend } from "react-icons/fi";
import { personalInfo } from "../utils/data";

const ContactMe = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", _honey: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Honeypot check — bots fill hidden fields, humans don't
    if (formData._honey) return;

    // Basic client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in all fields before sending.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSending(true);
    setError("");

    // Configuration exclusively via environment variables
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.warn(
        "EmailJS configuration missing. Please define VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your environment, and restrict allowed domains in the EmailJS dashboard."
      );
      setError(
        `Email service configuration is not set. Please reach out directly to ${personalInfo.email}.`
      );
      setSending(false);
      return;
    }

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY
      )
      .then(() => {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "", _honey: "" });
      })
      .catch((err) => {
        console.error("EmailJS submission error:", err);
        setError("Something went wrong while sending. Please try again or email directly.");
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink"
            >
              Contact
            </h2>
            <p className="mt-4 max-w-[45ch] text-base leading-relaxed text-muted">
              Send a message using the form or email me directly at{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-medium text-accent underline underline-offset-4 hover:opacity-80 transition-opacity break-all sm:break-normal"
              >
                {personalInfo.email}
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-card border border-border bg-surface p-6 sm:p-8">
              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-card border border-accent bg-bg p-4 text-sm text-ink"
                >
                  <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>Thank you. Your message has been sent.</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-card border border-ink bg-bg p-4 text-sm text-ink"
                >
                  <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                {/* Honeypot hidden input */}
                <input
                  type="text"
                  name="_honey"
                  value={formData._honey}
                  onChange={handleChange}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      aria-required="true"
                      autoComplete="name"
                      className="w-full min-h-[44px] rounded-card border border-border bg-bg px-3 py-2 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:bg-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      aria-required="true"
                      autoComplete="email"
                      className="w-full min-h-[44px] rounded-card border border-border bg-bg px-3 py-2 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:bg-surface"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message"
                    required
                    aria-required="true"
                    rows={4}
                    className="w-full rounded-card border border-border bg-bg px-3 py-2 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:bg-surface resize-y"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-card bg-accent px-6 py-2.5 text-sm font-medium text-surface transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    <FiSend className="h-4 w-4" aria-hidden="true" />
                    <span>{sending ? "Sending..." : "Send message"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;
