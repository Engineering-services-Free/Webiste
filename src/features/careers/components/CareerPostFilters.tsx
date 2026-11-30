import { ChevronDown, RotateCcw } from "lucide-react";

import type {
  CareerCategory,
  GetCareerPostsParams,
  JobType,
} from "@/typings/career.typings";

import { JOB_TYPE_OPTIONS } from "../careerUtils";

interface CareerPostFiltersProps {
  filters: GetCareerPostsParams;
  categories: CareerCategory[];
  locations: string[];
  onFilterChange: (filters: GetCareerPostsParams) => void;
  onResetFilters: () => void;
}

const selectClass =
  "w-full appearance-none rounded-[4px] border border-ink/15 bg-white py-3.5 pl-4 pr-10 text-sm font-medium text-ink shadow-[0_6px_18px_-12px_rgba(13,15,18,0.22)] outline-none transition hover:border-ink/30 focus:border-brand focus:ring-3 focus:ring-brand/15";

export const CareerPostFilters = ({
  filters,
  categories,
  locations,
  onFilterChange,
  onResetFilters,
}: CareerPostFiltersProps) => {
  const selectedCategory =
    typeof filters.jobCategory === "string" ? filters.jobCategory : "";
  const selectedJobType =
    typeof filters.jobType === "string" ? filters.jobType : "";
  const selectedLocation = filters.location ?? "";

  const hasActiveFilters = Boolean(
    selectedCategory || selectedJobType || selectedLocation,
  );

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="grid flex-1 gap-4 sm:grid-cols-3 lg:max-w-3xl">
        <div className="relative">
          <label htmlFor="career-filter-category" className="sr-only">
            Job Category
          </label>
          <select
            id="career-filter-category"
            value={selectedCategory}
            onChange={(event) =>
              onFilterChange({
                ...filters,
                jobCategory: event.target.value || undefined,
              })
            }
            className={selectClass}
          >
            <option value="">All Job Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.jobcategory}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/55" />
        </div>

        <div className="relative">
          <label htmlFor="career-filter-type" className="sr-only">
            Job Type
          </label>
          <select
            id="career-filter-type"
            value={selectedJobType}
            onChange={(event) =>
              onFilterChange({
                ...filters,
                jobType: (event.target.value as JobType) || undefined,
              })
            }
            className={selectClass}
          >
            <option value="">All Job Type</option>
            {JOB_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/55" />
        </div>

        <div className="relative">
          <label htmlFor="career-filter-location" className="sr-only">
            Job Location
          </label>
          <select
            id="career-filter-location"
            value={selectedLocation}
            onChange={(event) =>
              onFilterChange({
                ...filters,
                location: event.target.value || undefined,
              })
            }
            className={selectClass}
          >
            <option value="">All Job Location</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/55" />
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-2 self-start rounded-[4px] border border-ink/15 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink/75 transition hover:border-ink hover:text-ink lg:self-auto"
        >
          <RotateCcw className="size-3.5" />
          Reset filters
        </button>
      )}
    </div>
  );
};
