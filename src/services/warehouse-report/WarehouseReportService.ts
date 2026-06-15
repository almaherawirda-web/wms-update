import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { WarehouseReportFreshMilkParams } from "@/services/warehouse-report/type";

export const useWarehouseReportStore = defineStore("warehouse-report", () => {
  // fetch data
  function fetchFreshMilk(
    warehouseReportFreshMilkParams: WarehouseReportFreshMilkParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...warehouseReportFreshMilkParams,
      ...apiOptions,
    };

    return ApiService.query("warehouses/report-fresh-milk", { params });
  }

  return {
    fetchFreshMilk,
  };
});
