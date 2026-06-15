import type { SupplierSource } from "@/services/supplier-source/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useSupplierSourceStore = defineStore("supplier-source", () => {
  // get list
  function getSupplierSource(supplierUuid: string | string[] | undefined) {
    return ApiService.get(`suppliers/${supplierUuid}/sources`);
  }

  // add data
  function addSupplierSource(supplierUuid: string, params: SupplierSource) {
    return ApiService.post(`suppliers/${supplierUuid}/sources`, params);
  }

  // update data
  function updateSupplierSource(
    supplierUuid: string | string[] | undefined,
    uuid: string | string[] | undefined,
    params: SupplierSource
  ) {
    return ApiService.put(`suppliers/${supplierUuid}/sources/${uuid}`, params);
  }

  // update status
  function updateStatusSupplierSource(
    supplierUuid: string,
    uuid: string,
    status: boolean
  ) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(
      `suppliers/${supplierUuid}/sources/${uuid}`,
      params
    );
  }

  // delete data
  function deleteSupplierSource(
    supplierUuid: string | string[] | undefined,
    uuid: string | string[] | undefined
  ) {
    return ApiService.delete(`suppliers/${supplierUuid}/sources/${uuid}`);
  }

  return {
    getSupplierSource,
    addSupplierSource,
    updateSupplierSource,
    updateStatusSupplierSource,
    deleteSupplierSource,
  };
});
