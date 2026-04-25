import { Button } from "@/components/ui/Button";

export function UsersErrorState() {
  return (
    <div className="text-center py-10 text-red-500">
      <p className="text-lg font-semibold">Something went wrong</p>
      <p className="text-sm mb-4">Failed to load users</p>
      <Button variant="primary" onClick={() => window.location.reload()}>
        Retry
      </Button>
    </div>
  );
}
