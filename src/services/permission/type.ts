import type { ApiParams } from "@/services/ApiParamService";

export interface PermissionParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface PermissionProperties {
  id: string;
  name: string;
}

export interface Permission {
  id?: string;
  name?: string;
}

export interface PermissionForm {
  name: string;
}
