import { Metadata } from "next";
import Users from "./Users";

export const metadata: Metadata = {
  title: "Users",
  description:
    "A simple dashboard to display users with pagination, search, and sorting features.",
};

export default function UsersPage() {
  return <Users />;
}
