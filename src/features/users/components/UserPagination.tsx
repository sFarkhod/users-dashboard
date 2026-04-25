import { Button } from "@/components/ui/Button";

interface Props {
  page: number;
  setPage: (value: number | ((prev: number) => number)) => void;
}

export function UsersPagination({ page, setPage }: Props) {
  return (
    <div className="flex gap-2 mt-4">
      <Button
        variant="secondary"
        disabled={page === 0}
        onClick={() => setPage((p) => p - 1)}
      >
        Prev
      </Button>

      <Button variant="secondary" onClick={() => setPage((p) => p + 1)}>
        Next
      </Button>
    </div>
  );
}
