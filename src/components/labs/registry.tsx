// Lab views by slug. Add one line per lab (the slug must match src/content/labs.ts).
import type { ReactNode } from "react";
import QuadraticLab from "./QuadraticLab";

export const LAB_VIEWS: Record<string, () => ReactNode> = {
  quadratic: () => <QuadraticLab />,
};
