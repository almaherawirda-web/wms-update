import type { Group, GroupParams } from "@/services/group/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useGroupStore = defineStore("group", () => {
  // fetch data
  function fetchGroup(
    groupParams: GroupParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...groupParams,
      ...apiOptions,
    };

    return ApiService.query("groups", { params });
  }

  // fetch detail
  function detailGroup(uuid: string | undefined) {
    return ApiService.get("groups", uuid);
  }

  // add data
  function addGroup(params: Group) {
    return ApiService.post("groups", params);
  }

  // update data
  function updateGroup(uuid: string | string[] | undefined, params: Group) {
    return ApiService.put(`groups/${uuid}`, params);
  }

  // update status
  function updateStatusGroup(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`groups/${uuid}`, params);
  }

  // delete data
  function deleteGroup(uuid: string) {
    return ApiService.delete(`groups/${uuid}`);
  }

  return {
    fetchGroup,
    detailGroup,
    addGroup,
    updateGroup,
    updateStatusGroup,
    deleteGroup,
  };
});
