import { apiClient } from "./apiclients";

import type {
  CareerCategory,
  CareerPost,
  CheckCareerApplyInput,
  CheckCareerApplyResponse,
  CreateCareerApplyInput,
  CreateCareerApplyResponse,
  GetCareerCategoriesParams,
  GetCareerCategoriesResponse,
  GetCareerPostResponse,
  GetCareerPostsParams,
  GetCareerPostsResponse,
  UploadResumeResponse,
} from "../typings/career.typings";

type RawCareerPost = Omit<CareerPost, "id"> & {
  id?: string;
  _id?: string;
};

type RawCareerCategory = Omit<CareerCategory, "id"> & {
  id?: string;
  _id?: string;
};

type WithData<Response, Data> = Omit<Response, "data"> & {
  data: Data;
};

function normalizeCareerPost(raw: RawCareerPost): CareerPost {
  const { _id, id, ...rest } = raw;

  return {
    ...rest,
    id: id ?? _id ?? "",
  };
}

function normalizeCareerCategory(raw: RawCareerCategory): CareerCategory {
  const { _id, id, ...rest } = raw;

  return {
    ...rest,
    id: id ?? _id ?? "",
  };
}

function buildQueryString(
  params?: Record<string, string | string[] | number | boolean | undefined>,
): string {
  if (!params) {
    return "";
  }

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        searchParams.append(key, String(item));
      });

      return;
    }

    searchParams.append(key, String(value));
  });

  const queryString = searchParams.toString();

  return queryString ? `?${queryString}` : "";
}

export function getCareerPosts(
  params?: GetCareerPostsParams,
): Promise<GetCareerPostsResponse> {
  return apiClient
    .get<
      WithData<GetCareerPostsResponse, RawCareerPost[]>
    >(`/careers${buildQueryString(params as Record<string, string | string[] | number | boolean | undefined>)}`)
    .then((response) => ({
      ...response.data,
      data: response.data.data.map(normalizeCareerPost),
    }));
}

export function getCareerPostById(id: string): Promise<GetCareerPostResponse> {
  return apiClient
    .get<
      WithData<GetCareerPostResponse, RawCareerPost>
    >(`/careers/${encodeURIComponent(id)}`)
    .then((response) => ({
      ...response.data,
      data: normalizeCareerPost(response.data.data),
    }));
}

export function getCareerCategories(
  params?: GetCareerCategoriesParams,
): Promise<GetCareerCategoriesResponse> {
  return apiClient
    .get<
      WithData<GetCareerCategoriesResponse, RawCareerCategory[]>
    >(`/careers/categories${buildQueryString(params as Record<string, string | string[] | number | boolean | undefined>)}`)
    .then((response) => ({
      ...response.data,
      data: response.data.data.map(normalizeCareerCategory),
    }));
}

export function createCareerApply(
  input: CreateCareerApplyInput,
): Promise<CreateCareerApplyResponse> {
  return apiClient
    .post<CreateCareerApplyResponse>("/careers/applications", input)
    .then((response) => response.data);
}

export function checkCareerApply(
  input: CheckCareerApplyInput,
): Promise<CheckCareerApplyResponse> {
  return apiClient
    .post<CheckCareerApplyResponse>("/careers/applications/check", input)
    .then((response) => response.data);
}

export function uploadResume(file: File): Promise<UploadResumeResponse> {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("folder", "resumes");

  return apiClient
    .post<UploadResumeResponse>("/uploads/resume", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((response) => response.data);
}
