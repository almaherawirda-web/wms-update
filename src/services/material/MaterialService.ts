import type { Material, MaterialParams } from "@/services/material/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useMaterialStore = defineStore("material", () => {
  // fetch data
  function fetchMaterial(
    materialParams: MaterialParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...materialParams,
      ...apiOptions,
    };

    return ApiService.query("materials", { params });
  }

  // fetch detail
  function detailMaterial(uuid: string | undefined) {
    return ApiService.get("materials", uuid);
  }

  // add data
  function addMaterial(params: Material) {
    return ApiService.post("materials", params);
  }

  // update data
  function updateMaterial(
    uuid: string | string[] | undefined,
    params: Material
  ) {
    return ApiService.put(`materials/${uuid}`, params);
  }

  // update status
  function updateStatusMaterial(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`materials/${uuid}`, params);
  }

  // delete data
  function deleteMaterial(uuid: string) {
    return ApiService.delete(`materials/${uuid}`);
  }

  // get material type
  function getMaterialType() {
    return ApiService.get("material-type-list");
  }

  function getMaterialStockOnFactory(uuid: string) {
    return ApiService.get("material-stocks", uuid);
  }

  return {
    fetchMaterial,
    detailMaterial,
    addMaterial,
    updateMaterial,
    updateStatusMaterial,
    deleteMaterial,
    getMaterialType,
    getMaterialStockOnFactory,
  };
});
