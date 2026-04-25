import { User } from "../types";
import { ChevronUp, ChevronDown } from "lucide-react";

interface SortState {
  field: string;
  order: "asc" | "desc";
}

interface Props {
  users: User[];
  sort: SortState;
  onSort: (field: string) => void;
  onRowClick: (user: User) => void;
}

export function UsersTable({ users, sort, onSort, onRowClick }: Props) {
  const renderSortIcon = (field: string) => {
    if (sort.field !== field) return null;

    return sort.order === "asc" ? (
      <ChevronUp size={14} className="inline ml-1" />
    ) : (
      <ChevronDown size={14} className="inline ml-1" />
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="max-h-100 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-50 text-left text-black sticky top-0 z-10">
            <tr className="border-b border-gray-200">
              <th
                className="p-3 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => onSort("firstName")}
              >
                <div className="flex items-center gap-1">
                  Name
                  {renderSortIcon("firstName")}
                </div>
              </th>

              <th
                className="p-3 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => onSort("email")}
              >
                <div className="flex items-center gap-1">
                  Email
                  {renderSortIcon("email")}
                </div>
              </th>

              <th className="p-3 cursor-pointer hover:bg-gray-100 transition-colors">Gender</th>

              <th className="p-3 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => onSort("age")}>
                <div className="flex items-center gap-1">
                  Age
                  {renderSortIcon("age")}
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                onClick={() => onRowClick(user)}
                className="border-b last:border-0 border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="p-3 whitespace-nowrap">
                  {user.firstName} {user.lastName}
                </td>
                <td className="p-3 whitespace-nowrap">{user.email}</td>
                <td className="p-3 whitespace-nowrap">{user.gender}</td>
                <td className="p-3 whitespace-nowrap">{user.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
