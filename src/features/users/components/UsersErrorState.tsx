export function UsersErrorState() {
  return (
    <div className="text-center py-10 text-red-500">
      <p className="text-lg font-semibold">Something went wrong</p>
      <p className="text-sm mb-4">Failed to load users</p>
      <button
        className="px-4 py-2 border rounded"
        onClick={() => window.location.reload()}
      >
        Retry
      </button>
    </div>
  );
}
