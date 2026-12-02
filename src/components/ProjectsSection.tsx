import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { calculateStickyCardScale } from '../utils/portfolioMath';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { ResilientImage } from './ResilientImage';

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: StickyProjectCardProps) {
  const targetScale = calculateStickyCardScale(index, totalCards);
  const startRange = index / totalCards;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.article
        aria-label={`${project.number} ${project.name}`}
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 origin-top"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <span
              className="text-[#D7E2EA] font-black leading-none shrink-0 tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              {project.number}
            </span>

            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category}
              </p>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-medium uppercase tracking-wide text-[#D7E2EA] truncate">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton
            label={project.buttonLabel ?? 'Live Project'}
            onClick={() => window.open(project.liveUrl, '_blank', 'noopener,noreferrer')}
            ariaLabel={`View live project ${project.name}`}
          />
        </div>

        {/* Bottom Row: 2-Column Image Grid (40% / 60%) */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch">
          {/* Left Column: 40% with 2 stacked images */}
          <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Inspect ${project.name} render 1`}
              className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <ResilientImage
                src={project.col1Images[0]}
                alt={`${project.name} primary detail render`}
                loading="lazy"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle={project.name}
              />
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Inspect ${project.name} render 2`}
              className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <ResilientImage
                src={project.col1Images[1]}
                alt={`${project.name} secondary angle render`}
                loading="lazy"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle={project.name}
              />
            </button>
          </div>

          {/* Right Column: 60% with 1 tall image matching left column height */}
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Inspect ${project.name} hero showcase render`}
            className="w-full md:w-[60%] relative min-h-[220px] md:min-h-0 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
          >
            <ResilientImage
              src={project.col2Image}
              alt={`${project.name} wide composition render`}
              loading="lazy"
              className="w-full h-[220px] md:absolute md:inset-0 md:h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-300 group-hover:scale-[1.02]"
              fallbackTitle={project.name}
            />
          </button>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-20"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projects
          </h2>
        </FadeIn>

        <div ref={containerRef} className="relative">
          {PROJECTS.map((project, index) => (
            <StickyProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              progress={scrollYProgress}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
