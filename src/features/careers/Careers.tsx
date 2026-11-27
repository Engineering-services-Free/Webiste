import { useState } from "react";

import { useCareerPosts, useCareerCategories } from "@/hooks/useCareer";

import type {
  CareerPost,
  GetCareerPostsParams,
} from "@/typings/career.typings";

import { CareerPostFilters } from "./components/CareerPostFilters";
import { CareerPostList } from "./components/CareerPostList";

const defaultFilters: GetCareerPostsParams = {
  page: 1,
  limit: 10,
  sortBy: "postedAt",
  sortOrder: "desc",
};

export const Careers = () => {
  const [filters, setFilters] = useState<GetCareerPostsParams>(defaultFilters);

  const [selectedPost, setSelectedPost] = useState<CareerPost | null>(null);

  const careerPostsQuery = useCareerPosts(filters);

  const careerCategoriesQuery = useCareerCategories({
    page: 1,
    limit: 100,
    sortBy: "jobcategory",
    sortOrder: "asc",
  });

  const posts = careerPostsQuery.data?.data ?? [];
  const categories = careerCategoriesQuery.data?.data ?? [];
  const pagination = careerPostsQuery.data?.pagination;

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

  const handleViewPost = (post: CareerPost) => {
    setSelectedPost(post);
  };

  return (
    <div className="space-y-6">
      <CareerPostFilters
        filters={filters}
        categories={categories}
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
        onViewPost={handleViewPost}
      />

      {selectedPost ? <pre>{JSON.stringify(selectedPost, null, 2)}</pre> : null}
    </div>
  );
};
