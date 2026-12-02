import React from 'react';
import { HTMLMotionProps, motion } from 'motion/react';

type SupportedTag = 'div' | 'section' | 'header' | 'nav' | 'h1' | 'h2' | 'p' | 'span' | 'article';
type MotionElementComponent = React.ComponentType<HTMLMotionProps<SupportedTag>>;

const MOTION_ELEMENTS: Record<SupportedTag, MotionElementComponent> = {
  div: motion.create('div') as MotionElementComponent,
  section: motion.create('section') as MotionElementComponent,
  header: motion.create('header') as MotionElementComponent,
  nav: motion.create('nav') as MotionElementComponent,
  h1: motion.create('h1') as MotionElementComponent,
  h2: motion.create('h2') as MotionElementComponent,
  p: motion.create('p') as MotionElementComponent,
  span: motion.create('span') as MotionElementComponent,
  article: motion.create('article') as MotionElementComponent,
};

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}: FadeInProps) {
  const MotionTag = MOTION_ELEMENTS[as];

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
