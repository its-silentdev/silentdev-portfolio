import React from 'react';
import { ABOUT_DECORATIVE_ASSETS, ABOUT_PARAGRAPH } from '../data/portfolioData';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-label="About Adil"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-x-clip"
    >
      {/* Four Corner 3D Decorative Assets */}
      {ABOUT_DECORATIVE_ASSETS.map((asset) => (
        <div
          key={asset.id}
          className={`absolute pointer-events-none select-none z-0 ${asset.className}`}
        >
          <FadeIn
            delay={asset.delay}
            x={asset.x}
            y={asset.y}
            duration={asset.duration}
          >
            <ResilientImage
              src={asset.src}
              alt={asset.alt}
              className="w-full h-auto object-contain block"
              decorative
            />
          </FadeIn>
        </div>
      ))}

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_PARAGRAPH}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton onClick={onOpenContact} />
        </div>
      </div>
    </section>
  );
}
