import { useQuery } from "@tanstack/react-query";
import { usersApi } from "./users.api";

export function useMembers(enabled = true) {
  return useQuery({
    queryKey: ["members"],
    queryFn: usersApi.getMembers,
    enabled,
  });
}