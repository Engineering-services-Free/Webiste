import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Link, useParams } from "react-router-dom";

import { UniversalError } from "@/components/common/UniversalError";
import {
  PageHero,
  PageSkeleton,
  QueryError,
  RichText,
} from "@/components/site/ui";
import { useCareerCategories, useCareerPost } from "@/hooks/useCareer";
import { usePageMeta } from "@/hooks/usePageMeta";
import { formatDate } from "@/lib/format";
import { EASE } from "@/lib/site";

import { formatJobType, resolveCareerCategoryName } from "./careerUtils";
import { CareerApplyForm } from "./components/CareerApplyForm";

export function CareerDetailsPage() {
  const { id = "" } = useParams<{ id: string }>();
  const postQuery = useCareerPost(id);
  const categoriesQuery = useCareerCategories({
    page: 1,
    limit: 100,
    sortBy: "jobcategory",
    sortOrder: "asc",
  });

  const post = postQuery.data?.data;
  const categories = categoriesQuery.data?.data ?? [];
  const categoryName = resolveCareerCategoryName(post?.jobCategory, categories);

  usePageMeta(
    post ? `${post.jobTitle} | Careers` : "Career Details",
    post?.shortDescription,
  );

  if (postQuery.error && postQuery.data === undefined) {
    return (
      <QueryError
        error={postQuery.error}
        onRetry={() => void postQuery.refetch()}
      />
    );
  }

  if (postQuery.data && !post) {
    return <UniversalError type="not-found" />;
  }

  if (!post) {
    return <PageSkeleton />;
  }

  const jobTypeLabel = formatJobType(post.jobType);
  const deadline = post.applicationDeadline
    ? formatDate(post.applicationDeadline)
    : "";

  const metaRows = [
    { label: "Job Category", value: categoryName },
    { label: "Job Type", value: jobTypeLabel },
    { label: "Job Location", value: post.location },
    { label: "Experience", value: post.experience },
    { label: "Salary", value: post.salary },
    { label: "Application Deadline", value: deadline },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  return (
    <>
      <PageHero
        compact
        eyebrow={categoryName || "Careers"}
        title={post.jobTitle}
        description={post.shortDescription}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Careers", to: "/careers" },
          { label: post.jobTitle },
        ]}
      />

      <section className="container-site py-16 sm:py-24">
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          Back to all openings
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <h2 className="font-heading text-3xl text-ink sm:text-4xl">
              {post.jobTitle}
            </h2>

            {metaRows.length > 0 && (
              <dl className="mt-5 space-y-1.5 text-[0.98rem] leading-7 text-ink/85">
                {metaRows.map((row) => (
                  <div key={row.label} className="flex flex-wrap gap-1.5">
                    <dt className="font-semibold text-ink">{row.label}:</dt>
                    <dd className="text-muted-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {post.shortDescription && (
              <p className="mt-6 text-[1.02rem] leading-7 text-ink/85">
                {post.shortDescription}
              </p>
            )}

            {post.detailDescription && (
              <div className="mt-5">
                <RichText value={post.detailDescription} />
              </div>
            )}

            {post.responsibilities.length > 0 && (
              <div className="mt-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-ink">
                  WHAT YOU&apos;LL BE DOING
                </h3>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[0.98rem] leading-7 text-muted-foreground">
                  {post.responsibilities.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {post.requirements.length > 0 && (
              <div className="mt-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-ink">
                  WHAT WE&apos;RE LOOKING FOR
                </h3>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[0.98rem] leading-7 text-muted-foreground">
                  {post.requirements.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
          >
            <CareerApplyForm post={post} categoryName={categoryName} />
          </motion.div>
        </div>
      </section>
    </>
  );
}
