import React, { useRef, useState } from "react";
import IconComponent from "@/components/ui/Icon";
import AnimatedContent from "@/components/ui/AnimatedContent";
import Loading from "@/components/Loading";

function ContactUs() {
  const accessKey = import.meta.env.VITE_CONTACT_ACCESS_KEY;
  const formRef = useRef(null);
  const submittedRef = useRef(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  function handleSubmit() {
    submittedRef.current = true;
    setIsSubmitting(true);
    setSuccessMessage("");
  }

  function handleIframeLoad() {
    if (!submittedRef.current) {
      return;
    }

    submittedRef.current = false;
    setIsSubmitting(false);
    setSuccessMessage("Your message has been sent successfully.");

    if (formRef.current) {
      formRef.current.reset();
    }

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  }

  return (
    <section id="contact" className="scroll-mt-28 bg-white">
      {isSubmitting && (
        <div className="fixed inset-0 z-50">
          <Loading message="Sending your message..." />
        </div>
      )}

      <iframe
        title="contact-form-submit-frame"
        name="contact-form-submit-frame"
        className="hidden"
        onLoad={handleIframeLoad}
      />

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse={false}
        config={{ tension: 60, friction: 30 }}
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
      >
        <div className="mb-20 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900">Get In Touch</h2>
        </div>
      </AnimatedContent>

      <div className="mx-auto grid max-w-7xl items-start gap-16 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse
          config={{ tension: 60, friction: 30 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <form
            ref={formRef}
            className="w-full space-y-6"
            action="https://api.web3forms.com/submit"
            method="POST"
            target="contact-form-submit-frame"
            onSubmit={handleSubmit}
          >
            {successMessage && (
              <div className="rounded-md border border-accent/20 bg-accent/10 px-4 py-3 text-sm font-medium text-gray-900">
                {successMessage}
              </div>
            )}

            <input type="hidden" name="access_key" value={accessKey} />
            <input type="hidden" name="subject" value="New website contact form submission" />
            <input type="hidden" name="from_name" value="Elysium Global Website" />

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name*
              </label>

              <input
                type="text"
                id="name"
                name="name"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                placeholder="Your Name"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email*
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone*
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  pattern="[+()\- 0-9]{7,20}"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message*
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-1 block w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                placeholder="Please describe what you need..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </AnimatedContent>

        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse={false}
          config={{ tension: 60, friction: 30 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="space-y-8 rounded-2xl border border-accent/20 bg-white p-8 shadow-lg">
            <h3 className="mb-6 text-3xl font-bold text-gray-900">Get in touch with our team</h3>

            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-gray-900">Ayub Khan</h4>

              <p className="text-sm text-gray-500">Director</p>

              <div className="flex items-center gap-3">
                <IconComponent icon="mdi:phone-outline" className="text-accent" width={20} />
                <span className="text-sm text-gray-700">+94 743 151 583</span>
              </div>

              <div className="flex items-center gap-3">
                <IconComponent icon="mdi:email-outline" className="text-accent" width={20} />
                <span className="break-all text-sm text-gray-700">elysiumglobal.ayubk@gmail.com</span>
              </div>
            </div>

            <hr className="border-t border-accent/10" />

            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-gray-900">Raisul Haq</h4>

              <p className="text-sm text-gray-500">Director</p>

              <div className="flex items-center gap-3">
                <IconComponent icon="mdi:phone-outline" className="text-accent" width={20} />
                <span className="text-sm text-gray-700">+94 772 482 238</span>
              </div>

              <div className="flex items-center gap-3">
                <IconComponent icon="mdi:email-outline" className="text-accent" width={20} />
                <span className="break-all text-sm text-gray-700">elysiumglobal.raisulhaq@gmail.com</span>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

export default ContactUs;
