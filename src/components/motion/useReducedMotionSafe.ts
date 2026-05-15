import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function useReducedMotionSafe() {
  return usePrefersReducedMotion();
}
