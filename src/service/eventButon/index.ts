import {
  TButton,
  TButtonPayload,
  TUpdateButtonPayload,
} from "@/types/eventButton";
import { apiClientRaw, ApiResponse } from "../apiClient";

export const createButton = async (
  payload: TButtonPayload,
): Promise<ApiResponse<TButton>> => {
  return apiClientRaw<TButton>("/event-button/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
};

export const getAllButtons = async (): Promise<ApiResponse<TButton[]>> => {
  return apiClientRaw<TButton[]>("/event-button", {
    method: "GET",
  });
};

export const getButtonById = async (
  buttonId: string,
): Promise<ApiResponse<TButton>> => {
  return apiClientRaw<TButton>(`/event-button/${buttonId}`, {
    method: "GET",
  });
};

export const updateButton = async (
  buttonId: string,
  payload: TUpdateButtonPayload,
): Promise<ApiResponse<TButton>> => {
  return apiClientRaw<TButton>(`/event-button/${buttonId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
};
