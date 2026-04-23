import { apiClient } from "@/lib/apiClient";
import { UsersResponse } from "./types";

export function getUsers(
  skip = 0,
  limit = 10,
  search = "",
  sortBy = "",
  order = "asc",
) {
  const params = new URLSearchParams();

  params.set("skip", String(skip));
  params.set("limit", String(limit));

  if (search) params.set("q", search);
  if (sortBy) {
    params.set("sortBy", sortBy);
    params.set("order", order);
  }

  return apiClient<UsersResponse>(`/users/search?${params.toString()}`);
}
