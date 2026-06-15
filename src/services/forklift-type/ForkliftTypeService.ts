import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { ForkliftTypeParams } from "@/services/forklift-type/type";

export const useForkliftTypeStore = defineStore("forklift-type", () => {
  // fetch data
  function fetchForkliftType(
    forkliftTypeParams: ForkliftTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...forkliftTypeParams,
      ...apiOptions,
    };

    return ApiService.query("forklift-types", { params });
  }

  // fetch detail
  function detailForkliftType(uuid: string | undefined) {
    return ApiService.get("forklift-types", uuid);
  }

  // update status
  function updateStatusForkliftType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`forklift-types/${uuid}`, params);
  }

  return {
    fetchForkliftType,
    detailForkliftType,
    updateStatusForkliftType,
  };
});
