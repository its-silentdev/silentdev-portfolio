import React, { useMemo, useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { calculateCharOpacityRange } from '../utils/portfolioMath';

interface CharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function AnimatedChar({ char, range, progress }: CharProps) {
  const opacity = useTransform(progress, range, [0.55, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = useMemo(() => {
    const tokens = text.split(' ');
    let charCursor = 0;
    const totalChars = text.length;

    return tokens.map((word, wordIdx) => {
      const chars = word.split('').map((char) => {
        const range = calculateCharOpacityRange(charCursor, totalChars);
        const index = charCursor;
        charCursor += 1;
        return { char, range, index };
      });
      // Account for space character between words
      if (wordIdx < tokens.length - 1) {
        charCursor += 1;
      }
      return { word, chars, wordIdx };
    });
  }, [text]);

  return (
    <p ref={containerRef} className={className} style={style} aria-label={text}>
      {words.map(({ chars, wordIdx }) => (
        <React.Fragment key={wordIdx}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {chars.map(({ char, range, index }) => (
              <AnimatedChar
                key={index}
                char={char}
                range={range}
                progress={scrollYProgress}
              />
            ))}
          </span>
          {wordIdx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </p>
  );
}
