import type {
  CareerCategory,
  CareerPost,
  GetCareerPostsParams,
} from "@/typings/career.typings";

interface CareerPostListProps {
  posts: CareerPost[];
  categories: CareerCategory[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  isFetching: boolean;
  isPlaceholderData: boolean;
  isError: boolean;
  onPageChange: (page: number) => void;
  onViewPost: (post: CareerPost) => void;
}

export const CareerPostList = ({
  posts,
  categories,
  pagination,
  isLoading,
  isFetching,
  isPlaceholderData,
  isError,
  onPageChange,
  onViewPost,
}: CareerPostListProps) => {
  return (
    <div>
      <pre>
        {JSON.stringify(
          {
            posts,
            categories,
            pagination,
            isLoading,
            isFetching,
            isPlaceholderData,
            isError,
          },
          null,
          2,
        )}
      </pre>
    </div>
  );
};
