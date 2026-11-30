import { useMemo, useState } from "react";

import {
  PageHero,
  PageSkeleton,
  QueryError,
  SectionHeading,
} from "@/components/site/ui";
import { useCareerCategories, useCareerPosts } from "@/hooks/useCareer";
import { usePageMeta } from "@/hooks/usePageMeta";
import { unique } from "@/lib/format";
import type { GetCareerPostsParams } from "@/typings/career.typings";

import { CareerPostFilters } from "./components/CareerPostFilters";
import { CareerPostList } from "./components/CareerPostList";

const defaultFilters: GetCareerPostsParams = {
  page: 1,
  limit: 12,
  sortBy: "postedAt",
  sortOrder: "desc",
};

export const Careers = () => {
  const [filters, setFilters] = useState<GetCareerPostsParams>(defaultFilters);
  usePageMeta(
    "Careers",
    "Explore open engineering, fabrication, and management positions at Muthammal Engineering Services.",
  );

  const careerPostsQuery = useCareerPosts(filters);
  const allPostsForLocationsQuery = useCareerPosts({
    page: 1,
    limit: 100,
    sortBy: "postedAt",
    sortOrder: "desc",
  });
  const careerCategoriesQuery = useCareerCategories({
    page: 1,
    limit: 100,
    sortBy: "jobcategory",
    sortOrder: "asc",
  });

  const locations = useMemo(() => {
    const sourcePosts =
      allPostsForLocationsQuery.data?.data ?? careerPostsQuery.data?.data ?? [];

    return unique(
      sourcePosts
        .map((post) => post.location?.trim() ?? "")
        .filter(Boolean),
    ).sort((a, b) => a.localeCompare(b));
  }, [allPostsForLocationsQuery.data?.data, careerPostsQuery.data?.data]);

  if (careerPostsQuery.error && careerPostsQuery.data === undefined) {
    return (
      <QueryError
        error={careerPostsQuery.error}
        onRetry={() => void careerPostsQuery.refetch()}
      />
    );
  }

  if (!careerPostsQuery.data) {
    return <PageSkeleton />;
  }

  const posts = careerPostsQuery.data.data;
  const categories = careerCategoriesQuery.data?.data ?? [];
  const pagination = careerPostsQuery.data.pagination;

  const handleFilterChange = (updatedFilters: GetCareerPostsParams) => {
    setFilters({
      ...updatedFilters,
      page: 1,
    });
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
  };

  const handlePageChange = (page: number) => {
    setFilters((previous) => ({
      ...previous,
      page,
    }));
  };

  const totalOpenings = pagination?.total ?? posts.length;

  return (
    <>
      <PageHero
        compact
        eyebrow="Careers"
        title="Join our engineering team"
        description="Build industrial structures, fabrication yards, and site projects alongside experienced engineers."
        crumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}
      />

      <section className="container-site py-20 sm:py-28">
        <SectionHeading
          eyebrow={`${totalOpenings} opening${totalOpenings === 1 ? "" : "s"}`}
          title="Current openings"
        />

        <div className="mt-12 space-y-10">
          <CareerPostFilters
            filters={filters}
            categories={categories}
            locations={locations}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
          />

          <CareerPostList
            posts={posts}
            categories={categories}
            pagination={pagination}
            isLoading={careerPostsQuery.isLoading}
            isFetching={careerPostsQuery.isFetching}
            isPlaceholderData={careerPostsQuery.isPlaceholderData}
            isError={careerPostsQuery.isError}
            onPageChange={handlePageChange}
            onRetry={() => void careerPostsQuery.refetch()}
          />
        </div>
      </section>
    </>
  );
};
