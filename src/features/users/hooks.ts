import { useQuery } from "@tanstack/react-query";
import { getUsers } from "./api";

export function useUsers(
  skip: number,
  limit: number,
  search: string,
  sortBy: string,
  order: string,
) {
  return useQuery({
    queryKey: ["users", skip, limit, search, sortBy, order],
    queryFn: () => getUsers(skip, limit, search, sortBy, order),
    placeholderData: (prev) => prev,
  });
}
