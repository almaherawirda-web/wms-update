import type {
  MaterialCategoryForm,
  MaterialCategoryParams,
} from "@/services/material-category/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useMaterialCategoryStore = defineStore("material-category", () => {
  // fetch data
  function fetchMaterialCategory(
    materialCategoryParams: MaterialCategoryParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...materialCategoryParams,
      ...apiOptions,
    };

    return ApiService.query("material-categories", { params });
  }

  // fetch detail
  function detailMaterialCategory(uuid: string | undefined) {
    return ApiService.get("material-categories", uuid);
  }

  // add data
  function addMaterialCategory(params: MaterialCategoryForm) {
    return ApiService.post("material-categories", params);
  }

  // update data
  function updateMaterialCategory(
    uuid: string | string[] | undefined,
    params: MaterialCategoryForm
  ) {
    return ApiService.put(`material-categories/${uuid}`, params);
  }

  // update status
  function updateStatusMaterialCategory(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`material-categories/${uuid}`, params);
  }

  // delete data
  function deleteMaterialCategory(uuid: string) {
    return ApiService.delete(`material-categories/${uuid}`);
  }

  // move up
  function moveMaterialCategory(uuid: string, move: string) {
    const params = {
      move,
    };

    return ApiService.patch(`material-categories/${uuid}/move`, params);
  }

  return {
    fetchMaterialCategory,
    detailMaterialCategory,
    addMaterialCategory,
    updateMaterialCategory,
    updateStatusMaterialCategory,
    deleteMaterialCategory,
    moveMaterialCategory,
  };
});
