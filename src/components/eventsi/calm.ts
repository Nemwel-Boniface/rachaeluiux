// Matches the design: motion-heavy effects are read once, at start, from the reduced motion setting.
export const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
