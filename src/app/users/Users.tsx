"use client";

import { useEffect, useState } from "react";
import { useUsers } from "@/features/users/hooks";
import { useDebounce } from "@/features/users/hooks/useDebounce";

import { UsersTableSkeleton } from "@/features/users/components/UsersTableSkeleton";
import { UsersEmptyState } from "@/features/users/components/UsersEmptyState";
import { UsersErrorState } from "@/features/users/components/UsersErrorState";
import { UsersTable } from "@/features/users/components/UserTable";
import { UsersPagination } from "@/features/users/components/UserPagination";
import { useRouter, useSearchParams } from "next/navigation";
import { User } from "@/features/users/types";
import { UserModal } from "@/features/users/components/UserModal";
import { Input } from "@/components/ui/Input";

interface SortState {
  field: string;
  order: "asc" | "desc";
}

export default function Users() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialPage = Math.max(Number(searchParams.get("page") || 1) - 1, 0);
  const initialSearch = searchParams.get("search") || "";
  const initialSortField = searchParams.get("sort") || "";
  const initialOrder = (searchParams.get("order") as "asc" | "desc") || "asc";

  const [page, setPage] = useState(initialPage);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState<SortState>({
    field: initialSortField,
    order: initialOrder,
  });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const limit = 10;
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isError, isFetching } = useUsers(
    page * limit,
    limit,
    debouncedSearch,
    sort.field,
    sort.order,
  );

  useEffect(() => {
    const params = new URLSearchParams();

    if (page > 0) params.set("page", String(page + 1));
    if (search) params.set("search", search);
    if (sort.field) {
      params.set("sort", sort.field);
      params.set("order", sort.order);
    }

    const queryString = params.toString();
    router.replace(queryString ? `/users?${queryString}` : "/users");
  }, [page, search, sort, router]);

  useEffect(() => {
    const newPage = Math.max(Number(searchParams.get("page") || 1) - 1, 0);
    const newSearch = searchParams.get("search") || "";
    const newSortField = searchParams.get("sort") || "";
    const newOrder = (searchParams.get("order") as "asc" | "desc") || "asc";

    setPage((prev) => (prev !== newPage ? newPage : prev));
    setSearch((prev) => (prev !== newSearch ? newSearch : prev));
    setSort((prev) =>
      prev.field !== newSortField || prev.order !== newOrder
        ? { field: newSortField, order: newOrder }
        : prev,
    );
  }, [searchParams]);

  const users = data?.users ?? [];
  const isEmpty = !isLoading && users.length === 0;

  const handleSort = (field: string) => {
    setPage(0);

    setSort((prev) => {
      if (prev.field !== field) {
        return { field, order: "asc" };
      }

      if (prev.order === "asc") {
        return { field, order: "desc" };
      }

      if (prev.order === "desc") {
        return { field: "", order: "asc" };
      }

      return { field, order: "asc" };
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users Dashboard</h1>

      <Input
        className="mb-4 max-w-sm"
        placeholder="Search users..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
      />

      {isLoading && <UsersTableSkeleton />}
      {isError && <UsersErrorState />}
      {isEmpty && !isError && <UsersEmptyState />}

      {!isLoading && !isError && users.length > 0 && (
        <div className="relative">
          {isFetching && (
            <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10">
              <span className="text-sm">Updating...</span>
            </div>
          )}

          <UsersTable
            users={users}
            sort={sort}
            onSort={handleSort}
            onRowClick={setSelectedUser}
          />

          <div className="flex items-center justify-between mt-4">
            <span className="text-sm text-gray-500">Page {page + 1}</span>
            <UsersPagination page={page} setPage={setPage} />
          </div>
        </div>
      )}

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
