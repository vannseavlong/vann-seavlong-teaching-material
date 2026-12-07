// Generic lesson helpers are shared with IB AI Unit 1; only the audience tag differs.
export {
  FormulaBox,
  FormulaRow,
  StepBox,
  WorkedExample,
  Practice,
  LessonSection,
} from "../../../../ai/unit-1/lesson/_sections/helpers";

/** Audience pill: this content is in both the Core and the Extended syllabus. */
export function CoreExtTag() {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-navy-900 border border-slate-200">
      Core + Extended
    </span>
  );
}
