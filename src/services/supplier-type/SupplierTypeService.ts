import type {
  SupplierType,
  SupplierTypeParams,
} from "@/services/supplier-type/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useSupplierTypeStore = defineStore("supplier-type", () => {
  // fetch data
  function fetchSupplierType(
    supplierTypeParams: SupplierTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...supplierTypeParams,
      ...apiOptions,
    };

    return ApiService.query("supplier-types", { params });
  }

  // fetch detail
  function detailSupplierType(uuid: string | undefined) {
    return ApiService.get("supplier-types", uuid);
  }

  // add data
  function addSupplierType(params: SupplierType) {
    return ApiService.post("supplier-types", params);
  }

  // update data
  function updateSupplierType(
    uuid: string | string[] | undefined,
    params: SupplierType
  ) {
    return ApiService.put(`supplier-types/${uuid}`, params);
  }

  // update status
  function updateStatusSupplierType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`supplier-types/${uuid}`, params);
  }

  // delete data
  function deleteSupplierType(uuid: string) {
    return ApiService.delete(`supplier-types/${uuid}`);
  }

  return {
    fetchSupplierType,
    detailSupplierType,
    addSupplierType,
    updateSupplierType,
    updateStatusSupplierType,
    deleteSupplierType,
  };
});
