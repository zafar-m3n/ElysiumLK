import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { company, directors, telHref } from "@/data/site";
import { EmailText } from "@/components/EmailText";

const topics = {
  partnership: {
    subject: "Brand partnership enquiry",
    message: "Hello, I'd like to talk about distributing our brand in Sri Lanka.\n\nBrand: \nProducts: \n",
  },
  "d-nex": {
    subject: "D-NEX Vitamin D3 & K2 enquiry",
    message: "Hello, I'd like to know more about D-NEX Vitamin D3 & K2.\n",
  },
  apex: {
    subject: "Apex enquiry",
    message: "Hello, I'd like to know more about Apex.\n",
  },
  "apex-trade": {
    subject: "Apex trade enquiry",
    message: "Hello, I'd like to stock Apex.\n\nShop or pharmacy name: \nLocation: \n",
  },
  "d-nex-trade": {
    subject: "D-NEX Vitamin D3 & K2 trade enquiry",
    message: "Hello, I'd like to stock D-NEX Vitamin D3 & K2.\n\nPharmacy or clinic name: \nLocation: \n",
  },
};

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

function ContactForm() {
  const accessKey = import.meta.env.VITE_CONTACT_ACCESS_KEY;
  const [params] = useSearchParams();
  const topic = topics[params.get("topic")];
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  useEffect(() => {
    if (topic && formRef.current) formRef.current.elements.message.value = topic.message;
  }, [topic]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Send failed");
      formRef.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
        <CheckCircle2 aria-hidden className="text-orange-ink" size={32} strokeWidth={1.6} />
        <h2 className="mt-4 text-4xl text-ink">Message sent</h2>
        <p className="mt-3 text-ink-soft">
          Thank you. Your message has been sent successfully, and one of our directors will get back to you shortly.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value={topic?.subject || "New website contact form submission"} />
      <input type="hidden" name="from_name" value="Elysium Global Website" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <Field id="name" label="Full name">
        <input id="name" name="name" type="text" required autoComplete="name" className="field" placeholder="Your name" />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="email" label="Email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            placeholder="you@company.com"
          />
        </Field>
        <Field id="phone" label="Phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[+()\- 0-9]{7,20}"
            title="7 to 20 digits. You can use +, spaces, brackets and dashes."
            className="field tabular"
            placeholder="+94 77 123 4567"
          />
        </Field>
      </div>

      <Field id="message" label="Message">
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="field resize-y"
          placeholder="Tell us what you need: brand partnership, trade supply or D-NEX."
        />
      </Field>

      {status === "error" && (
        <p ref={statusRef} tabIndex={-1} role="alert" className="border-l-0 bg-[#fdecea] p-4 text-sm text-[#8a1c12] outline-none">
          Your message couldn't be sent. Check your connection and try again, or email{" "}
          <a className="link font-semibold" href={`mailto:${directors[0].email}`}>
            {directors[0].email}
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-70">
        {status === "sending" && <Loader2 aria-hidden size={18} className="animate-spin" />}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export default function Contact() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&z=16&output=embed`;

  return (
    <>
      {/* Opening: the invitation beside the two directors you can call straight away. */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="iso-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_90%)]" />
        <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12">
          <div className="hero-rise lg:col-span-6">
            <h1 className="max-w-[12ch] text-display text-ink">Talk to Elysium</h1>
            <p className="mt-6 max-w-[48ch] text-lead text-ink-soft">
              Bringing a brand to Sri Lanka, stocking our products, or asking about D-NEX? Send us a message, or call a
              director directly.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {directors.map((d) => (
              <li key={d.id} className="flex flex-col items-center rounded-3xl bg-white p-7 text-center shadow-[0_24px_50px_-36px_rgba(26,28,32,0.5)] ring-1 ring-line">
                <span className="hex grid aspect-[1/1.1547] w-20 place-items-center bg-orange text-xl font-semibold text-ink">
                  {d.initials}
                </span>
                <p className="mt-4 text-2xl font-semibold text-ink">{d.name}</p>
                <p className="meta">{d.role}</p>
                <a href={telHref(d.phone)} className="btn btn-primary mt-5 w-full">
                  <Phone aria-hidden size={17} strokeWidth={1.75} />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a
                  href={`mailto:${d.email}`}
                  className="mt-3 inline-flex items-center gap-2 text-[0.92rem] text-ink-soft  hover:text-orange-ink"
                >
                  <Mail aria-hidden size={16} strokeWidth={1.75} className="shrink-0 text-orange-ink" />
                  <EmailText email={d.email} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The form on a raised card that overlaps the band below it. */}
      <section className="relative">
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-1/3 -z-10 bg-mist" />
        <div className="container-x grid items-start gap-10 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-7 shadow-[0_30px_70px_-45px_rgba(26,28,32,0.55)] ring-1 ring-line sm:p-10 lg:col-span-7">
            <h2 className="text-4xl text-ink">Send us a message</h2>
            <p className="meta mt-2">All fields are required.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-24">
            <div className="rounded-3xl bg-ember p-8 text-white">
              <h2 className="text-3xl">Our office</h2>
              <address className="mt-5 flex gap-3 not-italic text-white/90">
                <MapPin aria-hidden size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-amber" />
                <span>
                  {company.legalName}
                  {company.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <span className="block">{company.address.countryName}</span>
                </span>
              </address>
            </div>
            <div className="mt-6 overflow-hidden rounded-3xl bg-white ring-1 ring-line">
              <iframe
                title="Map showing Elysium's office in Kollupitiya, Colombo"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-80 w-full border-0 grayscale"
              />
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-4 inline-block"
            >
              Open in Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="h-20 md:h-28" />
      </section>
    </>
  );
}
