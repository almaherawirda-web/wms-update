import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  PalletCategory,
  PalletCategoryParams,
} from "@/services/pallet-category/type";

export const usePalletCategoryStore = defineStore("pallet-category", () => {
  // fetch data
  function fetchPalletCategory(
    palletCategoryParams: PalletCategoryParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...palletCategoryParams,
      ...apiOptions,
    };

    return ApiService.query("pallet-categories", { params });
  }

  // fetch detail
  function detailPalletCategory(uuid: string | undefined) {
    return ApiService.get("pallet-categories", uuid);
  }

  // add data
  function addPalletCategory(params: PalletCategory) {
    return ApiService.post("pallet-categories", params);
  }

  // update data
  function updatePalletCategory(
    uuid: string | string[] | undefined,
    params: PalletCategory
  ) {
    return ApiService.put(`pallet-categories/${uuid}`, params);
  }

  // update status
  function updateStatusPalletCategory(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`pallet-categories/${uuid}`, params);
  }

  // delete data
  function deletePalletCategory(uuid: string) {
    return ApiService.delete(`pallet-categories/${uuid}`);
  }

  return {
    fetchPalletCategory,
    detailPalletCategory,
    addPalletCategory,
    updatePalletCategory,
    updateStatusPalletCategory,
    deletePalletCategory,
  };
});
