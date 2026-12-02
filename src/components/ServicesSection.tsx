import React from 'react';
import { PROCESS, SERVICES } from '../data/portfolioData';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-label="Services"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-0"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={30}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Services
          </h2>
        </FadeIn>

        <div className="w-full">
          {SERVICES.map((service, i) => (
            <FadeIn
              key={service.number}
              delay={i * 0.1}
              y={30}
              className="border-b border-[#0C0C0C]/15 last:border-b-0"
            >
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 group"
              >
                <span
                  className="text-[#0C0C0C] font-black leading-none shrink-0 tabular-nums"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.number}
                </span>

                <div className="flex-1 max-w-2xl">
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      className="text-[#0C0C0C] font-medium uppercase tracking-wide"
                      style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                    >
                      {service.name}
                    </h3>
                    {onSelectService && (
                      <button
                        type="button"
                        onClick={() => onSelectService(service.name)}
                        className="text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/60 hover:text-[#0C0C0C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C] rounded px-2 py-1"
                      >
                        Inquire
                      </button>
                    )}
                  </div>
                  <p
                    className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl mt-2"
                    style={{
                      fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                      opacity: 0.6,
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-20 sm:mt-24">
          <FadeIn delay={0} y={30}>
            <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#0C0C0C]/60 text-center">How It Works</p>
            <h3 className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mt-3 mb-10" style={{ fontSize: 'clamp(2.2rem, 7vw, 80px)' }}>My Process</h3>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.1} y={30} className="rounded-[28px] border border-[#0C0C0C]/15 p-6">
                <p className="text-[#0C0C0C] font-black text-4xl leading-none">{step.number}</p>
                <h4 className="text-[#0C0C0C] font-medium uppercase tracking-wide mt-5">{step.title}</h4>
                <p className="text-[#0C0C0C]/60 font-light leading-relaxed mt-2">{step.detail}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
