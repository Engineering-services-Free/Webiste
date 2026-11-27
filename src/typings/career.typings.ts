import type {
  ApiResponse,
  PaginatedApiResponse,
  PaginationParams,
} from "./api.typings";

export type JobType = "FullTime" | "PartTime" | "Contract";

export type CareerPostStatus = "draft" | "published" | "closed";

export interface CareerCategory {
  id: string;
  jobcategory: string;
  createdAt: string;
  updatedAt: string;
}

export interface CareerPost {
  id: string;
  jobTitle: string;
  jobCategory: string;
  shortDescription: string;
  jobType: JobType;
  status: CareerPostStatus;
  detailDescription: string;
  location?: string;
  experience?: string;
  salary?: string;
  applicationDeadline?: string;
  requirements: string[];
  responsibilities: string[];
  postedAt: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GetCareerPostsParams extends PaginationParams {
  jobCategory?: string | string[];
  jobType?: JobType | JobType[];
  search?: string;
  location?: string;
  experience?: string;
  startDate?: string;
  endDate?: string;
  deadlineStartDate?: string;
  deadlineEndDate?: string;
  sortBy?: "postedAt" | "createdAt" | "updatedAt" | "jobTitle";
  sortOrder?: "asc" | "desc";
}

export interface GetCareerCategoriesParams extends PaginationParams {
  search?: string;
  sortBy?: "jobcategory" | "createdAt";
  sortOrder?: "asc" | "desc";
}

export type GetCareerPostsResponse = PaginatedApiResponse<CareerPost>;

export type GetCareerPostResponse = ApiResponse<CareerPost>;

export type GetCareerCategoriesResponse = PaginatedApiResponse<CareerCategory>;
