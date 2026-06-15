import type { ApiParams } from "@/services/ApiParamService";

export interface RoleParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface RoleProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

export interface Role {
  uuid?: string;
  name?: string;
  description?: string;
  is_active?: boolean;
}

export interface RoleForm {
  name: string;
  description?: string;
}
