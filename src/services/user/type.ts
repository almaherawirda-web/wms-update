import type { UserInformation } from "@/services/user-information/type";
import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface UserParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface UserProperties {
  uuid: string;
  username: string;
  role: string;
  is_active: boolean;
}

// Detail type
export interface User {
  uuid?: string;
  username?: string;
  timezone?: string;
  is_active?: boolean;
  role?: string;
  user_information?: UserInformation;
}

// Form type
export interface UserForm {
  username: string;
  password?: string;
  password_confirmation?: string;
  full_name?: string;
  email?: string;
  phone_number?: string;
}
