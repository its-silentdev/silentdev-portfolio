import React from 'react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ResilientImage } from './ResilientImage';
import { HERO_PORTRAIT_URL } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      className="relative h-screen min-h-[640px] flex flex-col justify-between bg-[#0C0C0C] overflow-x-clip"
      aria-label="Introduction"
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-30">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between w-full px-6 md:px-10 pt-6 md:pt-8"
        >
          <a
            href="#about"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] rounded"
          >
            About
          </a>
          <a
            href="#services"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] rounded"
          >
            Services
          </a>
          <a
            href="#projects"
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] rounded"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] rounded bg-transparent border-0"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <div className="overflow-hidden w-full px-3 sm:px-6 md:px-10 relative z-10">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5 select-none">
            Hi, i&apos;m Adil
          </h1>
        </FadeIn>
      </div>

      {/* 3D animated developer scene */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="hero-3d-grid" />
        <div className="hero-ring" />
        <div className="hero-orb left-[8%] top-[24%] h-24 w-24 bg-violet-600/35" />
        <div className="hero-orb right-[9%] top-[20%] h-16 w-16 bg-cyan-400/30" style={{ animationDelay: '-2s' }} />
        <div className="hero-orb right-[18%] bottom-[18%] h-28 w-28 bg-pink-600/25" style={{ animationDelay: '-4s' }} />
        <div className="hero-diamond left-[13%] top-[38%]" />
        <div className="hero-diamond right-[14%] top-[42%]" style={{ animationDelay: '-3s', width: 24, height: 24 }} />
        <div className="hero-diamond left-[22%] bottom-[16%]" style={{ animationDelay: '-5s', width: 18, height: 18 }} />
      </div>

      {/* Hero Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            wrapperClassName="w-full"
            innerClassName="w-full"
          >
            <ResilientImage
              src={HERO_PORTRAIT_URL}
              alt="Portrait of Adil, AI Developer & Designer"
              className="character-3d w-full h-auto object-contain block select-none"
              fallbackTitle="Adil — SilentDev"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto gap-4">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            muhammad adil rehman — silentdev, ai developer & designer
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
