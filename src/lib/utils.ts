import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const smoothEase = [0.16, 1, 0.3, 1];

export const fadeInUp = {
  initial: { opacity: 0, y: 36, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, ease: smoothEase },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 30, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.6, ease: smoothEase },
};

export const cardHover = {
  rest: { y: 0, scale: 1, boxShadow: "0 4px 24px rgba(36, 45, 80, 0.08)" },
  hover: { 
    y: -6, 
    scale: 1.015, 
    boxShadow: "0 12px 40px rgba(66, 55, 255, 0.15)",
    borderColor: "rgba(66, 55, 255, 0.3)",
  },
};

export const imageHover = {
  rest: { scale: 1 },
  hover: { scale: 1.04 },
};

export const buttonHover = {
  rest: { y: 0 },
  hover: { y: -2 },
};
