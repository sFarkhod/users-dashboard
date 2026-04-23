import { User } from "../types";

interface SortState {
  field: string;
  order: "asc" | "desc";
}

interface Props {
  users: User[];
  sort: SortState;
  onSort: (field: string) => void;
}

export function UsersTable({ users, sort, onSort }: Props) {
  const renderSortIcon = (field: string) => {
    if (sort.field !== field) return null;
    return sort.order === "asc" ? " ↑" : " ↓";
  };

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="max-h-100 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-100 text-left text-black sticky top-0 z-10">
            <tr>
              <th
                className="p-3 cursor-pointer"
                onClick={() => onSort("firstName")}
              >
                Name{renderSortIcon("firstName")}
              </th>

              <th
                className="p-3 cursor-pointer"
                onClick={() => onSort("email")}
              >
                Email{renderSortIcon("email")}
              </th>

              <th className="p-3">Gender</th>

              <th className="p-3 cursor-pointer" onClick={() => onSort("age")}>
                Age{renderSortIcon("age")}
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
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
