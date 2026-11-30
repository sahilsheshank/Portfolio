import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Check, CheckCircle, Copy, EnvelopeSimple, MapPin, PaperPlaneTilt, Phone, WarningCircle,
} from "@phosphor-icons/react";
import { CONTACT } from "../constants";
import { BlurSwap, Reveal, SectionHeading, Spotlight, buttonStyles } from "./ui";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email, like name@company.com.";
  if (message.trim().length < 10) errors.message = "Write at least 10 characters so I know how to help.";
  return errors;
};

const Field = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-sm font-medium text-neutral-300">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 flex items-center gap-1 text-sm text-red-500">
        <WarningCircle size={16} aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
);

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-ink-700/80 px-3 py-3 text-base text-white placeholder:text-neutral-600 transition-colors duration-200 ease-standard focus:outline-none focus:ring-2 focus:ring-white/40 ${
    hasError ? "border-red-400/60" : "border-white/10 hover:border-white/20 focus:border-white/30"
  }`;

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [sentTo, setSentTo] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      await emailjs.send("service_wjtcn29", "template_st8532q", form, "1mCAewSVsefRDvqxT");
      setSentTo(form.email.trim());
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch (err) {
      console.error("Error sending message:", err);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const details = [
    { icon: EnvelopeSimple, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: "Phone", value: CONTACT.phoneNo, href: `tel:${CONTACT.phoneNo.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: CONTACT.address },
  ];

  return (
    <section id="contact" className="border-t border-white/10 py-16 lg:py-24">
      <SectionHeading index="05" label="Contact" title="Let's build something that ships." accent="ships">
        Hiring for a frontend or full stack role, or have a project in mind? Send a message and I'll get back to you.
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="space-y-3 lg:col-span-5">
          {details.map(({ icon: Icon, label, value, href }) => (
            <Spotlight
              key={label}
              className="motion-card flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-800/80 p-4 backdrop-blur-sm hover:border-white/20"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl icon-tile text-white ring-1 ring-white/10">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-neutral-500">{label}</p>
                {href ? (
                  <a href={href} className="block truncate text-white transition-colors duration-200 ease-standard hover:text-neutral-300">
                    {value}
                  </a>
                ) : (
                  <p className="truncate text-white">{value}</p>
                )}
              </div>
              {label === "Email" && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="motion-press flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-neutral-400 hover:bg-white/10 hover:text-white"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  <BlurSwap swapKey={copied ? "copied" : "copy"}>
                    {copied ? (
                      <Check size={18} weight="bold" className="text-emerald-500" />
                    ) : (
                      <Copy size={18} />
                    )}
                  </BlurSwap>
                </button>
              )}
            </Spotlight>
          ))}
          <p className="sr-only" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-3xl border-gradient p-px shadow-2xl shadow-black/60">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-6 rounded-[calc(1.5rem-1px)] bg-ink-800/95 p-6 backdrop-blur-sm sm:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Priya Kulkarni"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass(errors.name)}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="priya@company.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass(errors.email)}
                />
              </Field>
            </div>
            <Field id="message" label="Message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about the role or project."
                value={form.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${inputClass(errors.message)} resize-y`}
              />
            </Field>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className={`${buttonStyles.primary} text-base`}
              >
                <BlurSwap swapKey={status === "sending" ? "sending" : "idle"}>
                  {status === "sending" ? "Sending message…" : "Send message"}
                  <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
                </BlurSwap>
              </button>

              <div aria-live="polite" className="text-sm">
                {status === "sent" && (
                  <p className="flex items-center gap-2 text-emerald-500">
                    <CheckCircle size={18} aria-hidden="true" />
                    Message sent. I'll reply to {sentTo}.
                  </p>
                )}
                {status === "error" && (
                  <p className="flex items-center gap-2 text-red-500">
                    <WarningCircle size={18} aria-hidden="true" />
                    Message failed to send. Email me at {CONTACT.email}.
                  </p>
                )}
              </div>
            </div>
          </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
