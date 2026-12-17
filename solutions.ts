import "server-only";
import s1 from "@/data/cases/case-1/solution.json";
import s2 from "@/data/cases/case-2/solution.json";
import s3 from "@/data/cases/case-3/solution.json";
import s4 from "@/data/cases/case-4/solution.json";
import s5 from "@/data/cases/case-5/solution.json";
import s6 from "@/data/cases/case-6/solution.json";
import type { CaseSolution } from "./types";

const SOLUTIONS: Record<string, CaseSolution> = {
  "case-1": s1,
  "case-2": s2,
  "case-3": s3,
  "case-4": s4,
  "case-5": s5,
  "case-6": s6,
};

export function getSolution(caseId: string): CaseSolution | undefined {
  return SOLUTIONS[caseId];
}
