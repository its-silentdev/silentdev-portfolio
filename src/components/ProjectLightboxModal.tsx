import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ContactButton } from './ContactButton';
import { ResilientImage } from './ResilientImage';

interface ProjectLightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (project: ProjectItem) => void;
}

export function ProjectLightboxModal({
  project,
  onClose,
  onInquireSimilar,
}: ProjectLightboxModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % 3);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i + 2) % 3);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const images = [project.col2Image, project.col1Images[0], project.col1Images[1]];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-[32px] sm:rounded-[40px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA] max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
              <span className="tabular-nums">{project.number}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-lightbox-title"
              className="hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight mt-1"
            >
              {project.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project showcase"
            className="p-2 rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Viewer */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#141416] h-[36vh] sm:h-[44vh] w-full">
          <ResilientImage
            src={images[activeIndex]}
            alt={`${project.name} showcase render ${activeIndex + 1}`}
            className="w-full h-full object-cover"
            fallbackTitle={project.name}
          />

          <button
            type="button"
            onClick={() => setActiveIndex((i) => (i + 2) % 3)}
            aria-label="Previous render"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-black/80 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setActiveIndex((i) => (i + 1) % 3)}
            aria-label="Next render"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-black/80 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Thumbnail Switcher */}
        <div className="grid grid-cols-3 gap-3 mt-3.5">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select render ${idx + 1}`}
              className={`rounded-2xl overflow-hidden h-16 sm:h-20 border-2 transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'border-[#D7E2EA] opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-85'
              }`}
            >
              <ResilientImage
                src={src}
                alt={`${project.name} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                fallbackTitle={`Render ${idx + 1}`}
              />
            </button>
          ))}
        </div>

        {/* Summary & Deliverables */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mt-5 pt-4 border-t border-[#D7E2EA]/15">
          <div className="max-w-xl">
            <p className="text-sm sm:text-base text-[#D7E2EA]/85 font-light leading-relaxed">
              {project.summary}
            </p>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 mt-3">
              {project.deliverables.join(' · ')}
            </p>
          </div>

          <ContactButton
            label="Book Similar"
            onClick={() => onInquireSimilar(project)}
          />
        </div>
      </div>
    </div>
  );
}
