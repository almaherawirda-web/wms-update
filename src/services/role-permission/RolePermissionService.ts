import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type {
  RolePermissionForm,
  RolePermissionParams,
} from "@/services/role-permission/type";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Options } from "@/core/types";

export const useRolePermissionStore = defineStore("role-permission", () => {
  function fetchRolePermission(
    params: RolePermissionParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];
    return ApiService.query("role-permissions", {
      params: { ...params, ...apiOptions },
    });
  }

  function addRolePermission(params: RolePermissionForm) {
    const data = {
      role_uuid: params.role_uuid,
      permission_id: params.permission_uuid,
    };
    return ApiService.post("role-permissions", data);
  }

  function detailRolePermission(uuid: string) {
    return ApiService.get("role-permissions", uuid);
  }

  function deleteRolePermission(
    roleUuid: string,
    permissionId: string | number
  ) {
    return ApiService.delete(`role-permissions/${roleUuid}/${permissionId}`);
  }

  return {
    fetchRolePermission,
    detailRolePermission,
    addRolePermission,
    deleteRolePermission,
  };
});
