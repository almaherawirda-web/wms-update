import type { Supplier, SupplierParams } from "@/services/supplier/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useSupplierStore = defineStore("supplier", () => {
  // fetch data
  function fetchSupplier(
    supplierParams: SupplierParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...supplierParams,
      ...apiOptions,
    };

    return ApiService.query("suppliers", { params });
  }

  // fetch detail
  function detailSupplier(uuid: string | undefined) {
    return ApiService.get("suppliers", uuid);
  }

  // add data
  function addSupplier(params: Supplier) {
    return ApiService.post("suppliers", params);
  }

  // update data
  function updateSupplier(
    uuid: string | string[] | undefined,
    params: Supplier
  ) {
    return ApiService.put(`suppliers/${uuid}`, params);
  }

  // update status
  function updateStatusSupplier(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`suppliers/${uuid}`, params);
  }

  // delete data
  function deleteSupplier(uuid: string) {
    return ApiService.delete(`suppliers/${uuid}`);
  }

  return {
    fetchSupplier,
    detailSupplier,
    addSupplier,
    updateSupplier,
    updateStatusSupplier,
    deleteSupplier,
  };
});
