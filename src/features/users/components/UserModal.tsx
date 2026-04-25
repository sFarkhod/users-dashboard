import { Button } from "@/components/ui/Button";
import { User } from "../types";
import { X } from "lucide-react";

interface Props {
  user: User;
  onClose: () => void;
}

export function UserModal({ user, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md relative">
        <Button
          variant="ghost"
          onClick={onClose}
          className="absolute top-2 right-2 px-2 py-1 text-gray-500 hover:text-black"
        >
          <X size={18} />
        </Button>

        <h2 className="text-xl font-bold mb-4">
          {user.firstName} {user.lastName}
        </h2>

        <div className="space-y-2 text-sm">
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Age:</strong> {user.age}
          </p>
          <p>
            <strong>Gender:</strong> {user.gender}
          </p>
        </div>
      </div>
    </div>
  );
}
