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

export interface ResumeUploadResult {
  url?: string;
  storagePath?: string;
}

export interface UploadResumeResponse {
  success: true;
  message: string;
  data: ResumeUploadResult;
}

export interface CreateCareerApplyInput {
  jobId: string;
  fullName: string;
  email: string;
  phone: string;
  bio?: string;
  resume: string;
}

export type CheckCareerApplyInput = Pick<
  CreateCareerApplyInput,
  "jobId" | "email" | "phone"
>;

export interface CheckCareerApplyResponse {
  success: true;
  data: { eligible: true };
}

export interface CreateCareerApplyResponse {
  success: true;
  message: string;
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
