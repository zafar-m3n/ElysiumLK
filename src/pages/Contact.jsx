import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { DocHead } from "@/components/Blocks";
import { Stamp } from "@/components/Stamp";
import { company, directors, telHref } from "@/data/site";

const topics = {
  partnership: {
    subject: "Brand partnership enquiry",
    message: "Hello, I'd like to talk about distributing our brand in Sri Lanka.\n\nBrand: \nProducts: \n",
  },
  "d-nex": {
    subject: "D-NEX Vitamin D3 & K2 enquiry",
    message: "Hello, I'd like to know more about D-NEX Vitamin D3 & K2.\n",
  },
  "d-nex-trade": {
    subject: "D-NEX Vitamin D3 & K2 trade enquiry",
    message: "Hello, I'd like to stock D-NEX Vitamin D3 & K2.\n\nPharmacy or clinic name: \nLocation: \n",
  },
};

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label block">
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
        <CheckCircle2 aria-hidden className="text-stamp-ink" size={32} strokeWidth={1.6} />
        <h2 className="font-display mt-4 text-4xl text-ink">Message sent</h2>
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
      <section className="container-x pt-8 sm:pt-10">
        <DocHead title="Intake declaration" refText="Elysium Global Holding, Colombo" />
        <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:items-end lg:pt-14">
          <h1 className="font-display text-display text-ink lg:col-span-7">Talk to Elysium</h1>
          <p className="max-w-[48ch] text-lead text-ink-soft lg:col-span-5 lg:pb-3">
            Bringing a brand to Sri Lanka, stocking our products, or asking about D-NEX? Send us a message or contact a
            director directly.
          </p>
        </div>
      </section>

      <section className="container-x grid items-start gap-10 py-14 md:py-20 lg:grid-cols-12">
        <div className="sheet p-6 sm:p-10 lg:col-span-7">
          <DocHead title="Send us a message" refText="All fields required" />
          <div className="pt-8">
            <ContactForm />
          </div>
        </div>

        <aside className="grid gap-8 lg:col-span-5" aria-label="Contact details">
          <div className="sheet p-6 sm:p-8">
            <DocHead title="Contacts on file" refText="Directors" />
            <ul className="mt-2 divide-y divide-rule">
              {directors.map((d) => (
                <li key={d.id} className="py-6 last:pb-0">
                  <p className="font-display text-3xl text-ink">{d.name}</p>
                  <p className="field-label mt-1">{d.role}</p>
                  <a href={telHref(d.phone)} className="mt-4 flex items-center gap-3 text-ink-soft hover:text-ink">
                    <Phone aria-hidden size={18} strokeWidth={1.75} className="text-stamp-ink" />
                    <span className="tabular">{d.phone}</span>
                  </a>
                  <a
                    href={`mailto:${d.email}`}
                    className="mt-2 flex items-center gap-3 text-[0.95rem] text-ink-soft [overflow-wrap:anywhere] hover:text-ink"
                  >
                    <Mail aria-hidden size={18} strokeWidth={1.75} className="shrink-0 text-stamp-ink" />
                    {d.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sheet relative p-6 sm:p-8">
            <DocHead title="Office address" refText="Kollupitiya" />
            <address className="mt-5 flex gap-3 not-italic text-ink-soft">
              <MapPin aria-hidden size={18} strokeWidth={1.75} className="mt-1 shrink-0 text-stamp-ink" />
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
            <Stamp
              top="Destination"
              bottom="Sri Lanka"
              center="Colombo"
              sub="Office"
              rotate={11}
              size={112}
              className="absolute -bottom-8 right-6 hidden w-24 sm:block"
            />
          </div>
        </aside>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="sheet overflow-hidden">
          <iframe
            title="Map showing Elysium's office in Kollupitiya, Colombo"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[22rem] w-full border-0 grayscale-[35%] md:h-[28rem]"
          />
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-4 inline-block font-semibold"
        >
          Open in Google Maps
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
    </>
  );
}
