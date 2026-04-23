export function UsersTableSkeleton() {
  return (
    <div className="border rounded-lg overflow-hidden animate-pulse">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Gender</th>
            <th className="p-3">Age</th>
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: 8 }).map((_, i) => (
            <tr key={i} className="border-t">
              <td className="p-3">
                <div className="h-4 bg-gray-300 rounded w-24" />
              </td>
              <td className="p-3">
                <div className="h-4 bg-gray-300 rounded w-40" />
              </td>
              <td className="p-3">
                <div className="h-4 bg-gray-300 rounded w-16" />
              </td>
              <td className="p-3">
                <div className="h-4 bg-gray-300 rounded w-10" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
