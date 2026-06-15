import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { RoleForm, RoleParams } from "@/services/role/type";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Options } from "@/core/types";

export const useRoleStore = defineStore("role", () => {
  function fetchRole(roleParams: RoleParams, options?: Options): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];
    return ApiService.query("roles", {
      params: { ...roleParams, ...apiOptions },
    });
  }

  function detailRole(uuid: string) {
    return ApiService.get("roles", uuid);
  }

  function addRole(params: RoleForm) {
    return ApiService.post("roles", params);
  }

  function updateRole(uuid: string, params: RoleForm) {
    return ApiService.put(`roles/${uuid}`, params);
  }

  function updateStatusRole(uuid: string, status: boolean) {
    return ApiService.patch(`roles/${uuid}`, { is_active: status });
  }

  function deleteRole(uuid: string) {
    return ApiService.delete(`roles/${uuid}`);
  }

  return {
    fetchRole,
    detailRole,
    addRole,
    updateRole,
    updateStatusRole,
    deleteRole,
  };
});
