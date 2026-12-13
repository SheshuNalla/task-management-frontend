export interface Member {
  id: string;
  name: string;
  email: string;
  role: "member";
}

export interface UsersApiResponse {
  success: boolean;
  message: string;
  data: Member[];
}