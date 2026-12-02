export interface MagnetRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagnetOffset {
  active: boolean;
  x: number;
  y: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

/**
 * Calculates horizontal scroll offset for the dual-row marquee based on scroll position.
 */
export function calculateMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  windowHeight: number
): number {
  return (scrollY - sectionTop + windowHeight) * 0.3;
}

/**
 * Calculates target resting scale for each sticky-stacking project card.
 */
export function calculateStickyCardScale(index: number, totalCards: number): number {
  if (totalCards <= 0) return 1;
  return 1 - (totalCards - 1 - index) * 0.03;
}

/**
 * Computes magnetic pull translation when the pointer is within `padding` of an element's edges.
 */
export function calculateMagnetOffset(
  cursorX: number,
  cursorY: number,
  rect: MagnetRect,
  padding: number,
  strength: number
): MagnetOffset {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distX = Math.abs(centerX - cursorX);
  const distY = Math.abs(centerY - cursorY);

  const withinX = distX < rect.width / 2 + padding;
  const withinY = distY < rect.height / 2 + padding;

  if (!withinX || !withinY || strength === 0) {
    return { active: false, x: 0, y: 0 };
  }

  return {
    active: true,
    x: (cursorX - centerX) / strength,
    y: (cursorY - centerY) / strength,
  };
}

/**
 * Returns the [start, end] scroll progress range for a character at `index` out of `totalChars`.
 */
export function calculateCharOpacityRange(index: number, totalChars: number): [number, number] {
  if (totalChars <= 0) return [0, 1];
  const start = index / totalChars;
  const end = (index + 1) / totalChars;
  return [start, end];
}

/**
 * Validates the contact inquiry form fields and returns localized field errors.
 */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select a service.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief project description (at least 10 characters).';
  }

  return errors;
}
