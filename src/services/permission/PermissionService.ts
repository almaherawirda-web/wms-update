import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type {
  PermissionForm,
  PermissionParams,
} from "@/services/permission/type";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Options } from "@/core/types";

export const usePermissionStore = defineStore("permission", () => {
  function fetchPermission(
    permissionParams: PermissionParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];
    return ApiService.query("permissions", {
      params: { ...permissionParams, ...apiOptions },
    });
  }

  function detailPermission(uuid: string) {
    return ApiService.get("permissions", uuid);
  }

  function addPermission(params: PermissionForm) {
    return ApiService.post("permissions", params);
  }

  function updatePermission(uuid: string, params: PermissionForm) {
    return ApiService.put(`permissions/${uuid}`, params);
  }

  return {
    fetchPermission,
    detailPermission,
    addPermission,
    updatePermission,
  };
});
