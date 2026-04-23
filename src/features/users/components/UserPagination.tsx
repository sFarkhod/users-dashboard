interface Props {
  page: number;
  setPage: (value: number | ((prev: number) => number)) => void;
}

export function UsersPagination({ page, setPage }: Props) {
  return (
    <div className="flex gap-2 mt-4">
      <button
        className="px-3 py-1 border rounded"
        disabled={page === 0}
        onClick={() => setPage((p) => Math.max(p - 1, 0))}
      >
        Prev
      </button>

      <button
        className="px-3 py-1 border rounded"
        onClick={() => setPage((p) => p + 1)}
      >
        Next
      </button>
    </div>
  );
}
