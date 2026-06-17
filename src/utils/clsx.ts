import { clsx, type ClassValue } from 'clsx';

/**
 * Utility for conditionally joining CSS class names together.
 * For structa-react, we just use clsx since we use `av-` BEM-style classes.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
