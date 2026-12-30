import { ArrowRight, MapPin } from "lucide-react";
import * as motion from "motion/react-m";
import { Link } from "react-router-dom";

import { EmptyState, Pagination } from "@/components/site/ui";
import { EASE } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Pagination as PaginationMeta } from "@/typings/api.typings";
import type { CareerCategory, CareerPost } from "@/typings/career.typings";

import { formatJobType, resolveCareerCategoryName } from "../careerUtils";

interface CareerPostListProps {
  posts: CareerPost[];
  categories: CareerCategory[];
  pagination?: PaginationMeta;
  isLoading: boolean;
  isFetching: boolean;
  isPlaceholderData: boolean;
  isError: boolean;
  onPageChange: (page: number) => void;
  onViewPost?: (post: CareerPost) => void;
  onRetry?: () => void;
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
  onRetry,
}: CareerPostListProps) => {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-52 animate-pulse rounded-[4px] border border-ink/10 bg-white/80"
          />
        ))}
      </div>
    );
  }

  if (isError && posts.length === 0) {
    return (
      <div className="rounded-[4px] border border-dashed border-ink/20 bg-white/60 px-6 py-16 text-center">
        <p className="text-muted-foreground">
          Unable to load career openings right now.
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 inline-flex items-center rounded-[4px] bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (posts.length === 0) {
    return <EmptyState message="No career openings match your selection right now." />;
  }

  return (
    <div>
      <div
        className={cn(
          "grid gap-6 md:grid-cols-2 lg:grid-cols-3 transition-opacity duration-200",
          isPlaceholderData && isFetching && "opacity-60",
        )}
      >
        {posts.map((post, index) => {
          const categoryName = resolveCareerCategoryName(
            post.jobCategory,
            categories,
          );
          const jobTypeLabel = formatJobType(post.jobType);

          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: Math.min(index * 0.05, 0.25) }}
              className="h-full"
            >
              <Link
                to={`/careers/${post.id}`}
                onClick={() => onViewPost?.(post)}
                data-cursor="Apply"
                className="group flex h-full flex-col justify-between rounded-[4px] border border-ink/12 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(13,15,18,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-red/35 hover:shadow-[0_24px_48px_-24px_rgba(13,15,18,0.32)] sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-xl font-medium leading-snug text-brand-red transition-colors group-hover:text-brand sm:text-[1.35rem]">
                      {post.jobTitle}
                    </h3>
                    {jobTypeLabel && (
                      <span className="shrink-0 rounded-full border border-ink/12 bg-paper px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink/70">
                        {jobTypeLabel}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 space-y-1.5 text-[0.95rem] leading-6">
                    {categoryName && (
                      <p className="text-ink/85">{categoryName}</p>
                    )}
                    <p className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0 text-ink/45" />
                      <span>{post.location || "Location TBD"}</span>
                    </p>
                  </div>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-brand-red transition-colors group-hover:text-brand">
                  More Details
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <Pagination pagination={pagination} onChange={onPageChange} />
    </div>
  );
};
