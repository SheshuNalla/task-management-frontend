import { api } from "@/lib/axios";
import type { Member, UsersApiResponse } from "./users.types";

export const usersApi = {
  async getMembers(): Promise<Member[]> {
    const response = await api.get<UsersApiResponse>("/users/members");
    return response.data.data;
  },
};