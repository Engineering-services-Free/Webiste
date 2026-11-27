import type {
  CareerCategory,
  GetCareerPostsParams,
} from "@/typings/career.typings";

interface CareerPostFiltersProps {
  filters: GetCareerPostsParams;
  categories: CareerCategory[];
  onFilterChange: (filters: GetCareerPostsParams) => void;
  onResetFilters: () => void;
}

export const CareerPostFilters = ({
  filters,
  categories,
  onFilterChange,
  onResetFilters,
}: CareerPostFiltersProps) => {
  return (
    <div>
      <pre>
        {JSON.stringify(
          {
            filters,
            categories,
          },
          null,
          2,
        )}
      </pre>
    </div>
  );
};
