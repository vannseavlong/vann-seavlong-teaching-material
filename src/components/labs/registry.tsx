// Lab views by slug. Add one line per lab (the slug must match src/content/labs.ts).
import type { ReactNode } from "react";
import MotionLab from "./MotionLab";
import QuadraticLab from "./QuadraticLab";
import UnitCircleLab from "./UnitCircleLab";

export const LAB_VIEWS: Record<string, () => ReactNode> = {
  quadratic: () => <QuadraticLab />,
  "unit-circle": () => <UnitCircleLab />,
  motion: () => <MotionLab />,
};
