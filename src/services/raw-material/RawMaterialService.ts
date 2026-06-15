import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { RawMaterialParams } from "@/services/raw-material/type";

export const useRawMaterialStore = defineStore("raw-material", () => {
  // fetch data
  function fetchRawMaterial(
    rawMaterialParams: RawMaterialParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...rawMaterialParams,
      ...apiOptions,
    };

    return ApiService.query("raw-materials", { params });
  }

  return {
    fetchRawMaterial,
  };
});
