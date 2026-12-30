import React, { useState, useEffect } from "react";
import { Phone, MapPin, Send, Instagram, Sparkles } from "lucide-react";
import { ContactFormState } from "../types";
import { CONTACT, DEFAULT_CONTACT_FORM, SERVICE_OPTIONS } from "../constants";
import { buildWhatsAppURL } from "../utils/helpers";

interface ContactProps {
  prefillService?: string;
  prefillMessage?: string;
}

export const Contact: React.FC<ContactProps> = ({
  prefillService,
  prefillMessage,
}) => {
  const [formState, setFormState] = useState<ContactFormState>({
    ...DEFAULT_CONTACT_FORM,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (prefillService || prefillMessage) {
      setFormState((prev) => ({
        ...prev,
        service: prefillService || prev.service,
        message: prefillMessage || prev.message,
      }));
    }
  }, [prefillService, prefillMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const text = `Halo Uneed Developer, perkenalkan saya ${formState.name}.\n\nSaya tertarik dengan layanan: ${formState.service.toUpperCase()}.\n\nDetail Project: ${formState.message}\n\nEmail saya: ${formState.email}`;
    const waUrl = buildWhatsAppURL(text);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setIsSubmitting(false);
    setFormState({ ...DEFAULT_CONTACT_FORM });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      data-particle-chapter="5"
      className="relative min-h-screen pt-[52vh] pb-20 md:pt-36 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
        {/* Giant centered contact statement */}
        <div className="text-scrim text-scrim-wide text-center">
          <div
            data-reveal
            className="mb-6 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.26em] text-azure"
          >
            <Sparkles className="h-3.5 w-3.5 text-lime" />
            05 / Kontak Studio
          </div>

          <h2
            data-reveal
            className="font-display text-5xl font-semibold leading-[0.98] text-chalk sm:text-7xl"
          >
            <span className="outline-text block">Mulai Proyek Anda</span>
            <span className="block">Hari Ini</span>
          </h2>

          <a
            data-reveal
            href={CONTACT.INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gradient-brand mt-10 block font-display text-4xl font-semibold tracking-wide transition-opacity hover:opacity-80 sm:text-6xl lg:text-[6.5rem]"
          >
            {CONTACT.INSTAGRAM_HANDLE}
          </a>

          <a
            data-reveal
            href={CONTACT.WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-display text-2xl font-medium tracking-[0.1em] text-chalk transition-colors hover:text-lime sm:text-4xl"
          >
            {CONTACT.PHONE_DISPLAY}
          </a>

          <p data-reveal className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-mist">
            Siap membawa ide Anda ke level berikutnya? Konsultasikan kebutuhan
            website, aplikasi mobile, atau dashboard bisnis Anda bersama tim kami via
            WhatsApp atau Instagram.
          </p>
        </div>

        <div className="text-scrim-soft mt-20 grid gap-16 border-t border-white/10 pt-14 lg:grid-cols-12">
          {/* Minimal contact details */}
          <div data-reveal className="space-y-6 lg:col-span-5">
            <a
              href={CONTACT.WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-sm text-chalk transition-colors hover:text-lime"
            >
              <Phone className="h-4 w-4 shrink-0 text-lime" />
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                WhatsApp
              </span>
              <span className="ml-auto">{CONTACT.PHONE_DISPLAY}</span>
            </a>
            <a
              href={CONTACT.INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-sm text-chalk transition-colors hover:text-lime"
            >
              <Instagram className="h-4 w-4 shrink-0 text-lime" />
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                Instagram
              </span>
              <span className="ml-auto">{CONTACT.INSTAGRAM_HANDLE}</span>
            </a>
            <div className="flex items-start gap-4 text-sm text-chalk">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                Kantor Studio
              </span>
              <span className="ml-auto text-right text-xs leading-relaxed text-mist">
                {CONTACT.ADDRESS}
                <br />
                {CONTACT.ADDRESS_CITY}
              </span>
            </div>
          </div>

          {/* Minimal underline form */}
          <form
            data-reveal
            onSubmit={handleSubmit}
            className="space-y-8 lg:col-span-7"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                  Nama Lengkap
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Nama Anda"
                  className="w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-chalk outline-none placeholder:text-mist/50 focus:border-lime"
                />
              </label>
              <label className="block">
                <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                  Email
                </span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="email@anda.com"
                  className="w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-chalk outline-none placeholder:text-mist/50 focus:border-lime"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                Layanan yang Dibutuhkan
              </span>
              <select
                id="service"
                name="service"
                value={formState.service}
                onChange={handleChange}
                className="w-full border-b border-white/20 bg-ink py-2.5 text-sm text-chalk outline-none focus:border-lime"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                Detail Proyek
              </span>
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                value={formState.message}
                onChange={handleChange}
                placeholder="Ceritakan konsep, fitur utama, atau target waktu proyek Anda..."
                className="w-full resize-none border-b border-white/20 bg-transparent py-2.5 text-sm text-chalk outline-none placeholder:text-mist/50 focus:border-lime"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-3 font-display text-xl font-medium tracking-wider text-lime transition-colors hover:text-chalk disabled:opacity-60"
            >
              Kirim Brief via WhatsApp
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
