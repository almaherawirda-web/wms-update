import type {
  WarehouseType,
  WarehouseTypeParams,
} from "@/services/warehouse-type/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useWarehouseTypeStore = defineStore("warehouse-type", () => {
  // fetch data
  function fetchWarehouseType(
    warehouseTypeParams: WarehouseTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...warehouseTypeParams,
      ...apiOptions,
    };

    return ApiService.query("warehouse-types", { params });
  }

  // fetch detail
  function detailWarehouseType(uuid: string | undefined) {
    return ApiService.get("warehouse-types", uuid);
  }

  // add data
  function addWarehouseType(params: WarehouseType) {
    return ApiService.post("warehouse-types", params);
  }

  // update data
  function updateWarehouseType(
    uuid: string | string[] | undefined,
    params: WarehouseType
  ) {
    return ApiService.put(`warehouse-types/${uuid}`, params);
  }

  // update status
  function updateStatusWarehouseType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`warehouse-types/${uuid}`, params);
  }

  // delete data
  function deleteWarehouseType(uuid: string) {
    return ApiService.delete(`warehouse-types/${uuid}`);
  }

  return {
    fetchWarehouseType,
    detailWarehouseType,
    addWarehouseType,
    updateWarehouseType,
    updateStatusWarehouseType,
    deleteWarehouseType,
  };
});
