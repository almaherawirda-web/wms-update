import type { ApiParams } from "@/services/ApiParamService";

export interface RolePermissionParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface RolePermissionProperties {
  uuid: string;
  role: string;
  permission: string;
  is_active: boolean;
}

export interface RolePermission {
  uuid?: string;
  role?: string;
  permission?: string;
  is_active?: boolean;
}

export interface RolePermissionForm {
  role_uuid: string;
  permission_uuid: string;
}
