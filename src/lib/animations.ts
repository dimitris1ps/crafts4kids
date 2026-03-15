import type { Transition, Variants } from "framer-motion";

// --- Spring Presets ---
export const springSnappy: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

export const springGentle: Transition = {
  type: "spring",
  stiffness: 250,
  damping: 25,
};

export const springRubber: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 20,
};

export const springBounce: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 15,
};

// --- Card Swipe ---
export const cardSwipeExit: Transition = {
  ...springSnappy,
  duration: 0.3,
};

export const cardSwipeEnter: Transition = {
  ...springGentle,
  duration: 0.4,
};

export const cardSnapBack: Transition = {
  ...springRubber,
  duration: 0.5,
};

// --- Overlay ---
export const overlaySlideUp: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { ...springGentle, duration: 0.3 },
  },
  exit: {
    y: "100%",
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

export const overlayBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

// --- Category Morph (double tap) ---
export const categoryMorph: Transition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94],
};

// --- Button Press ---
export const buttonPress: Variants = {
  rest: { scale: 1 },
  pressed: { scale: 0.96 },
  hover: { scale: 1.02 },
};

export const buttonTransition: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  duration: 0.15,
};

// --- Card Hover (Desktop) ---
export const cardHover: Variants = {
  rest: {
    y: 0,
    boxShadow:
      "0 4px 8px rgba(51,33,29,0.08), 0 2px 4px rgba(51,33,29,0.04)",
  },
  hover: {
    y: -4,
    boxShadow:
      "0 8px 24px rgba(51,33,29,0.12), 0 4px 8px rgba(51,33,29,0.06)",
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

// --- Page Transitions ---
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

// --- Stagger Children ---
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

// --- Dot Indicator Pulse ---
export const dotPulse: Variants = {
  rest: { scale: 1 },
  pulse: {
    scale: [1, 1.3, 1],
    transition: { duration: 0.6, ease: "easeInOut" },
  },
};

// --- Card Lift (single tap) ---
export const cardLift: Variants = {
  rest: { y: 0, scale: 1 },
  lifted: {
    y: -20,
    scale: 1.02,
    transition: { ...springGentle, duration: 0.25 },
  },
};
