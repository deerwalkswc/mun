import { apiRequest } from "./api/client";
import type { Committee, GetCommitteesResponse } from "./types/committee";

export async function getCommittees(): Promise<Committee[]> {
  const response = await apiRequest<GetCommitteesResponse>("/committees/");
  return response.data;
}
