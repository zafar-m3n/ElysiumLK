import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import Picture from "@/components/Picture";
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
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} <span className="font-normal text-mute">(required)</span>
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
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-xl bg-white p-8 ring-1 ring-line outline-none">
        <CheckCircle2 aria-hidden className="text-ember-ink" size={32} strokeWidth={1.6} />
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
        <p ref={statusRef} tabIndex={-1} role="alert" className="rounded-lg bg-[#fdecea] p-4 text-sm text-[#8a1c12] outline-none">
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
      <section className="relative isolate overflow-hidden bg-sand">
        <Picture
          name="texture-band"
          alt=""
          priority
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_50%] opacity-70"
        />
        <div className="container-x pb-14 pt-20 sm:pt-28 md:pb-20">
          <h1 className="font-display max-w-[14ch] text-display text-ink">Talk to Elysium</h1>
          <p className="mt-6 max-w-[50ch] text-lead text-ink">
            Bringing a brand to Sri Lanka, stocking our products, or asking about D-NEX? Send us a message or contact a
            director directly.
          </p>
        </div>
      </section>

      <section className="container-x grid items-start gap-14 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display mb-8 text-4xl text-ink">Send us a message</h2>
          <ContactForm />
        </div>

        <aside className="grid gap-8 lg:col-span-5" aria-label="Contact details">
          <div className="rounded-xl bg-white p-6 ring-1 ring-line sm:p-8">
            <h2 className="font-display text-4xl text-ink">Our team</h2>
            <ul className="mt-6 divide-y divide-line">
              {directors.map((d) => (
                <li key={d.id} className="py-6 first:pt-0 last:pb-0">
                  <p className="text-lg font-semibold text-ink">{d.name}</p>
                  <p className="text-sm text-mute">{d.role}</p>
                  <a href={telHref(d.phone)} className="mt-4 flex items-center gap-3 text-ink-soft hover:text-ink">
                    <Phone aria-hidden size={18} strokeWidth={1.75} className="text-ember-ink" />
                    <span className="tabular">{d.phone}</span>
                  </a>
                  <a
                    href={`mailto:${d.email}`}
                    className="mt-2 flex items-center gap-3 text-[0.95rem] text-ink-soft [overflow-wrap:anywhere] hover:text-ink"
                  >
                    <Mail aria-hidden size={18} strokeWidth={1.75} className="shrink-0 text-ember-ink" />
                    {d.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="self-start rounded-xl bg-white p-6 ring-1 ring-line sm:p-8">
            <h2 className="font-display text-4xl text-ink">Our office</h2>
            <address className="mt-5 flex gap-3 not-italic text-ink-soft">
              <MapPin aria-hidden size={18} strokeWidth={1.75} className="mt-1 shrink-0 text-ember-ink" />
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
        </aside>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="overflow-hidden rounded-xl ring-1 ring-line">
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
