import React from 'react';
import {
  CERTIFICATES,
  EDUCATION,
  LANGUAGES,
  SKILLS,
  STATS,
  STRENGTHS,
  TOOLS,
} from '../data/portfolioData';
import { FadeIn } from './FadeIn';

export function ProfileSection() {
  return (
    <section
      id="profile"
      aria-label="Profile, education, certificates and skills"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60 text-center">
            Profile
          </p>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mt-3 mb-12 sm:mb-16"
            style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}
          >
            Education & Skills
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <FadeIn
              key={stat.label}
              delay={i * 0.08}
              y={30}
              className="rounded-[28px] border border-[#D7E2EA]/25 p-4 sm:p-6 text-center min-w-0 overflow-hidden"
            >
              <p className="text-[#D7E2EA] font-black text-[1.3rem] sm:text-4xl lg:text-5xl leading-none whitespace-nowrap">
                {stat.value}
              </p>
              <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm mt-3">
                {stat.label}
              </p>
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <FadeIn delay={0.1} y={30} className="rounded-[32px] border border-[#D7E2EA]/25 p-6 sm:p-8">
            <h3 className="text-[#D7E2EA] font-medium uppercase tracking-widest">Education</h3>
            <div className="mt-6 flex flex-col gap-6">
              {EDUCATION.map((item) => (
                <div key={item.title}>
                  <h4 className="text-[#D7E2EA] text-xl font-medium">{item.title}</h4>
                  <p className="text-[#D7E2EA]/70 mt-1">{item.place}</p>
                  <p className="text-[#D7E2EA]/55 font-light mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.18} y={30} className="rounded-[32px] border border-[#D7E2EA]/25 p-6 sm:p-8">
            <h3 className="text-[#D7E2EA] font-medium uppercase tracking-widest">Certificates</h3>
            <div className="mt-6 flex flex-col gap-6">
              {CERTIFICATES.map((cert) => (
                <div key={cert.title}>
                  <h4 className="text-[#D7E2EA] text-xl font-medium">
                    {cert.issuer} — {cert.title}
                  </h4>
                  <p className="text-[#D7E2EA]/70 mt-1">{cert.date}</p>
                  <p className="text-[#D7E2EA]/55 font-light mt-1">{cert.detail}</p>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm uppercase tracking-widest text-[#D7E2EA] underline underline-offset-4"
                  >
                    Open PDF
                  </a>
                </div>
              ))}
            </div>
            <h3 className="text-[#D7E2EA] font-medium uppercase tracking-widest mt-10">Languages</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {LANGUAGES.map((language) => (
                <span
                  key={language.name}
                  className="rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-sm text-[#D7E2EA]"
                >
                  {language.name} — {language.level}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} y={30} className="rounded-[32px] border border-[#D7E2EA]/25 p-6 sm:p-8 mt-4">
          <h3 className="text-[#D7E2EA] font-medium uppercase tracking-widest">Skills</h3>
          <div className="flex flex-wrap gap-2 mt-5">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-[#D7E2EA] text-[#0C0C0C] px-4 py-2 text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
          <h3 className="text-[#D7E2EA] font-medium uppercase tracking-widest mt-10">Tools</h3>
          <div className="flex flex-wrap gap-2 mt-5">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-sm text-[#D7E2EA]"
              >
                {tool}
              </span>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {STRENGTHS.map((strength, i) => (
            <FadeIn
              key={strength.title}
              delay={i * 0.08}
              y={30}
              className="rounded-[28px] border border-[#D7E2EA]/25 p-6"
            >
              <h3 className="text-[#D7E2EA] font-medium uppercase tracking-wide">
                {strength.title}
              </h3>
              <p className="text-[#D7E2EA]/60 font-light leading-relaxed mt-3">
                {strength.detail}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
