import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { ProductionNumberParams } from "@/services/production-number/type";

export const useProductionNumberStore = defineStore("production-number", () => {
  // fetch data
  function fetchProductionNumber(
    productionNumberParams: ProductionNumberParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...productionNumberParams,
      ...apiOptions,
    };

    return ApiService.query("production-numbers", { params });
  }

  // fetch detail
  function detailProductionNumber(uuid: string | undefined) {
    return ApiService.get("production-numbers", uuid);
  }

  return {
    fetchProductionNumber,
    detailProductionNumber,
  };
});
