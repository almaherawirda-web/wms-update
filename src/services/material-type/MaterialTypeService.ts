import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  MaterialTypeForm,
  MaterialTypeParams,
} from "@/services/material-type/type";

export const useMaterialTypeStore = defineStore("material-type", () => {
  // fetch data
  function fetchMaterialType(
    materialTypeParams: MaterialTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...materialTypeParams,
      ...apiOptions,
    };

    return ApiService.query("material-types", { params });
  }

  // fetch detail
  function detailMaterialType(uuid: string | undefined) {
    return ApiService.get("material-types", uuid);
  }

  // add data
  function addMaterialType(params: MaterialTypeForm) {
    return ApiService.post("material-types", params);
  }

  // update data
  function updateMaterialType(
    uuid: string | string[] | undefined,
    params: MaterialTypeForm
  ) {
    return ApiService.put(`material-types/${uuid}`, params);
  }

  // update status
  function updateStatusMaterialType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`material-types/${uuid}`, params);
  }

  // delete data
  function deleteMaterialType(uuid: string) {
    return ApiService.delete(`material-types/${uuid}`);
  }

  return {
    fetchMaterialType,
    detailMaterialType,
    addMaterialType,
    updateMaterialType,
    updateStatusMaterialType,
    deleteMaterialType,
  };
});
