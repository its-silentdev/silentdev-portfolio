import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import {
  ContactFormErrors,
  ContactFormValues,
  validateContactForm,
} from '../utils/portfolioMath';

interface ContactModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialService = 'AI Web Apps',
  onClose,
}: ContactModalProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    service: initialService,
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setValues((prev) => ({
        ...prev,
        service: initialService || 'AI Web Apps',
      }));
      setErrors({});
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const subject = encodeURIComponent(`${values.service} inquiry from ${values.name}`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\nService: ${values.service}\n\n${values.message}`);
    window.location.href = `mailto:adilishere.001@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      name: '',
      email: '',
      service: initialService || 'AI Web Apps',
      message: '',
    });
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-[32px] border border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 p-2 rounded-full text-[#D7E2EA]/70 hover:text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-8 text-center flex flex-col items-center gap-4">
            <CheckCircle2 className="w-12 h-12 text-[#BBCCD7]" aria-hidden="true" />
            <h2
              id="contact-modal-title"
              className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight"
            >
              Message Ready
            </h2>
            <p className="text-[#D7E2EA]/80 text-sm sm:text-base max-w-md leading-relaxed">
              Thanks, {values.name}. Your email app should open with your {values.service} message ready to send to Adil.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full border border-[#D7E2EA]/40 px-6 py-2.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                New Inquiry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#0C0C0C] hover:bg-white transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                Start a Project
              </p>
              <h2
                id="contact-modal-title"
                className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mt-1"
              >
                Contact Adil
              </h2>
              <a
                href="mailto:adilishere.001@gmail.com"
                className="text-sm text-[#D7E2EA]/80 hover:text-[#D7E2EA] transition-colors"
              >
                adilishere.001@gmail.com
              </a>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-xs uppercase tracking-wider text-[#D7E2EA]/80 font-medium"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={values.name}
                onChange={(e) => {
                  setValues((v) => ({ ...v, name: e.target.value }));
                  if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                }}
                placeholder="Your name"
                className="w-full rounded-xl border border-[#D7E2EA]/25 bg-[#141417] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7]"
              />
              {errors.name && (
                <p className="text-xs text-rose-400" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-xs uppercase tracking-wider text-[#D7E2EA]/80 font-medium"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={(e) => {
                  setValues((v) => ({ ...v, email: e.target.value }));
                  if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                }}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#D7E2EA]/25 bg-[#141417] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7]"
              />
              {errors.email && (
                <p className="text-xs text-rose-400" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-service"
                className="text-xs uppercase tracking-wider text-[#D7E2EA]/80 font-medium"
              >
                Service
              </label>
              <select
                id="contact-service"
                value={values.service}
                onChange={(e) => {
                  setValues((v) => ({ ...v, service: e.target.value }));
                  if (errors.service) setErrors((err) => ({ ...err, service: undefined }));
                }}
                className="w-full rounded-xl border border-[#D7E2EA]/25 bg-[#141417] px-4 py-3 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#BBCCD7]"
              >
                {SERVICES.map((s) => (
                  <option key={s.number} value={s.name}>
                    {s.number} — {s.name}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="text-xs text-rose-400" role="alert">
                  {errors.service}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs uppercase tracking-wider text-[#D7E2EA]/80 font-medium"
              >
                Project Brief
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={values.message}
                onChange={(e) => {
                  setValues((v) => ({ ...v, message: e.target.value }));
                  if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                }}
                placeholder="Tell me about your project..."
                className="w-full rounded-xl border border-[#D7E2EA]/25 bg-[#141417] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#BBCCD7] resize-none"
              />
              {errors.message && (
                <p className="text-xs text-rose-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-6 py-3 text-xs uppercase tracking-widest text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow:
                    '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                  outline: '2px solid #FFFFFF',
                  outlineOffset: '-3px',
                }}
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
