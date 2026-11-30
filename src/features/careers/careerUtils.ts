import type { CareerCategory, JobType } from "@/typings/career.typings";

const OBJECT_ID_REGEX = /^[a-f0-9]{24}$/i;

export const JOB_TYPE_OPTIONS: { value: JobType; label: string }[] = [
  { value: "FullTime", label: "Full Time" },
  { value: "PartTime", label: "Part Time" },
  { value: "Contract", label: "Contract" },
];

export function formatJobType(jobType?: JobType | string): string {
  if (!jobType) {
    return "";
  }

  const matched = JOB_TYPE_OPTIONS.find((option) => option.value === jobType);
  if (matched) {
    return matched.label;
  }

  return jobType.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export function resolveCareerCategoryName(
  categoryValue: string | undefined,
  categories: CareerCategory[],
): string {
  if (!categoryValue) {
    return "";
  }

  const matched = categories.find((category) => category.id === categoryValue);
  if (matched) {
    return matched.jobcategory;
  }

  // Avoid rendering raw MongoDB ObjectIds if categories haven't loaded yet.
  return OBJECT_ID_REGEX.test(categoryValue) ? "" : categoryValue;
}
