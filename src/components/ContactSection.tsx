import React, { useState } from 'react';
import { PROFILE, SERVICES, SOCIAL_LINKS } from '../data/portfolioData';
import { FadeIn } from './FadeIn';

export function ContactSection() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    service: SERVICES[0].name,
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      values.subject || `${values.service} inquiry from ${values.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nService: ${values.service}\n\n${values.message}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    'w-full rounded-xl border border-[#D7E2EA]/25 bg-[#141417] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7]';

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60 text-center">
            Get In Touch
          </p>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mt-3 mb-12 sm:mb-16"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Contact
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <FadeIn delay={0.1} y={30} className="rounded-[32px] border border-[#D7E2EA]/25 p-6 sm:p-8">
            <h3 className="text-[#D7E2EA] text-2xl font-medium">{PROFILE.fullName}</h3>
            <p className="text-[#D7E2EA]/60 mt-1">
              {PROFILE.brand} — {PROFILE.role}
            </p>
            <div className="mt-8 flex flex-col gap-4 text-[#D7E2EA]">
              <a href={`mailto:${PROFILE.email}`} className="hover:opacity-70 transition-opacity">
                Email — {PROFILE.email}
              </a>
              <a href={PROFILE.phoneHref} className="hover:opacity-70 transition-opacity">
                Phone / WhatsApp — {PROFILE.phone}
              </a>
              <p>Location — {PROFILE.location}</p>
            </div>

            <h3 className="text-[#D7E2EA] font-medium uppercase tracking-widest mt-10">
              Social Media
            </h3>
            <div className="mt-5 flex flex-col gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#D7E2EA]/20 px-5 py-4 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  <span className="font-medium">{social.name}</span>
                  <span className="text-sm text-[#D7E2EA]/60 text-right">{social.label}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-10">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
              >
                View CV
              </a>
              <a
                href={PROFILE.cvUrl}
                download
                className="rounded-full bg-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#0C0C0C] hover:bg-white transition-colors"
              >
                Download CV
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.18} y={30} className="rounded-[32px] border border-[#D7E2EA]/25 p-6 sm:p-8">
            <h3 className="text-[#D7E2EA] text-2xl font-medium">Send a message</h3>
            <p className="text-[#D7E2EA]/60 font-light mt-2">
              Fill this in and your email app will open with the message ready to send.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
              <input
                required
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                placeholder="Your Name"
                className={inputClass}
              />
              <input
                required
                type="email"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                placeholder="Your Email"
                className={inputClass}
              />
              <select
                value={values.service}
                onChange={(e) => setValues((v) => ({ ...v, service: e.target.value }))}
                className={inputClass}
                aria-label="Service"
              >
                {SERVICES.map((service) => (
                  <option key={service.number} value={service.name}>
                    {service.number} — {service.name}
                  </option>
                ))}
              </select>
              <input
                value={values.subject}
                onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                placeholder="Subject"
                className={inputClass}
              />
              <textarea
                required
                rows={6}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                placeholder="Your Message"
                className={`${inputClass} resize-none`}
              />
              <button
                type="submit"
                className="rounded-full text-white font-medium uppercase tracking-widest px-8 py-4 text-sm cursor-pointer transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow:
                    '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                  outline: '2px solid #FFFFFF',
                  outlineOffset: '-3px',
                }}
              >
                Send Message
              </button>
            </form>
          </FadeIn>
        </div>

        <footer className="mt-16 pt-8 border-t border-[#D7E2EA]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#D7E2EA]/55">
          <p>
            {PROFILE.fullName} — {PROFILE.brand}
          </p>
          <p>{PROFILE.location}</p>
        </footer>
      </div>
    </section>
  );
}
