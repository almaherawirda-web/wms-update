import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  PsaMaterialTypeForm,
  PsaMaterialTypeParams,
} from "@/services/production-staging-area-material-type/type";

export const usePsaMaterialTypeStore = defineStore("psa-material-type", () => {
  // fetch data
  function fetchPsaMaterialType(
    psaMaterialTypeParams: PsaMaterialTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...psaMaterialTypeParams,
      ...apiOptions,
    };

    return ApiService.query("production-staging-area-material-types", {
      params,
    });
  }

  // fetch detail
  function detailPsaMaterialType(uuid: string) {
    return ApiService.get("production-staging-area-material-types", uuid);
  }

  // add data
  function addPsaMaterialType(params: PsaMaterialTypeForm) {
    return ApiService.post("production-staging-area-material-types", params);
  }

  // update data
  function updatePsaMaterialType(uuid: string, params: PsaMaterialTypeForm) {
    return ApiService.put(
      `production-staging-area-material-types/${uuid}`,
      params
    );
  }

  // update status
  function updateStatusPsaMaterialType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(
      `production-staging-area-material-types/${uuid}`,
      params
    );
  }

  return {
    fetchPsaMaterialType,
    addPsaMaterialType,
    detailPsaMaterialType,
    updatePsaMaterialType,
    updateStatusPsaMaterialType,
  };
});
