import type {
  WarehouseGrade,
  WarehouseGradeParams,
} from "@/services/warehouse-grade/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useWarehouseGradeStore = defineStore("warehouse-grade", () => {
  // fetch data
  function fetchWarehouseGrade(
    warehouseGradeParams: WarehouseGradeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...warehouseGradeParams,
      ...apiOptions,
    };

    return ApiService.query("warehouse-grades", { params });
  }

  // fetch detail
  function detailWarehouseGrade(uuid: string | undefined) {
    return ApiService.get("warehouse-grades", uuid);
  }

  // add data
  function addWarehouseGrade(params: WarehouseGrade) {
    return ApiService.post("warehouse-grades", params);
  }

  // update data
  function updateWarehouseGrade(
    uuid: string | string[] | undefined,
    params: WarehouseGrade
  ) {
    return ApiService.put(`warehouse-grades/${uuid}`, params);
  }

  // update status
  function updateStatusWarehouseGrade(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`warehouse-grades/${uuid}`, params);
  }

  // delete data
  function deleteWarehouseGrade(uuid: string) {
    return ApiService.delete(`warehouse-grades/${uuid}`);
  }

  return {
    fetchWarehouseGrade,
    detailWarehouseGrade,
    addWarehouseGrade,
    updateWarehouseGrade,
    updateStatusWarehouseGrade,
    deleteWarehouseGrade,
  };
});
