import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";

import {
  checkCareerApply,
  createCareerApply,
  getCareerCategories,
  getCareerPostById,
  getCareerPosts,
  uploadResume,
} from "../api/careers.api";

import type {
  CheckCareerApplyInput,
  CreateCareerApplyInput,
  GetCareerCategoriesParams,
  GetCareerPostsParams,
} from "../typings/career.typings";

import {
  PUBLIC_CONTENT_STALE_TIME,
  PUBLIC_LIST_STALE_TIME,
} from "./queryConfig";

export function useCareerPosts(params?: GetCareerPostsParams) {
  return useQuery({
    queryKey: ["careerPosts", params],
    queryFn: () => getCareerPosts(params),
    staleTime: PUBLIC_LIST_STALE_TIME,
    placeholderData: keepPreviousData,
  });
}

export function useCareerPost(id: string) {
  return useQuery({
    queryKey: ["careerPosts", "id", id],
    queryFn: () => getCareerPostById(id),
    enabled: Boolean(id),
    staleTime: PUBLIC_CONTENT_STALE_TIME,
  });
}

export function useCareerCategories(params?: GetCareerCategoriesParams) {
  return useQuery({
    queryKey: ["careerCategories", params],
    queryFn: () => getCareerCategories(params),
    staleTime: PUBLIC_LIST_STALE_TIME,
    placeholderData: keepPreviousData,
  });
}

export function useCreateCareerApply() {
  return useMutation({
    mutationFn: (input: CreateCareerApplyInput) => createCareerApply(input),
  });
}

export function useCheckCareerApply() {
  return useMutation({
    mutationFn: (input: CheckCareerApplyInput) => checkCareerApply(input),
  });
}

export function useUploadResume() {
  return useMutation({
    mutationFn: (file: File) => uploadResume(file),
  });
}
