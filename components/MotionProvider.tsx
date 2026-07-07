"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

// Centralizes prefers-reduced-motion handling for every Framer Motion
// animation in the app instead of checking it in each component.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
