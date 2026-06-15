import type {
  PurchaseOrder,
  PurchaseOrderExtractedImport,
  PurchaseOrderParams,
} from "@/services/purchase-order/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const usePurchaseOrderStore = defineStore("purchase-order", () => {
  // fetch data
  function fetchPurchaseOrder(
    purchaseOrderParams: PurchaseOrderParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...purchaseOrderParams,
      ...apiOptions,
    };

    return ApiService.query("purchase-orders", { params });
  }

  // fetch detail
  function detailPurchaseOrder(uuid: string | undefined) {
    return ApiService.get("purchase-orders", uuid);
  }

  // add data
  function addPurchaseOrder(params: PurchaseOrder) {
    return ApiService.post("purchase-orders", params);
  }

  // update data
  function updatePurchaseOrder(
    uuid: string | string[] | undefined,
    params: PurchaseOrder
  ) {
    return ApiService.put(`purchase-orders/${uuid}`, params);
  }

  // approve data
  function approvePurchaseOrder(uuid: string | string[] | undefined) {
    const params = {
      is_approved: true,
    };

    return ApiService.patch(`purchase-orders/${uuid}/approve`, params);
  }

  // get delivery by purchase order
  function getDelivery(uuid: string) {
    return ApiService.get(`purchase-orders/${uuid}/delivery`);
  }

  // extract file upload
  function extractFileUpload(params: FormData) {
    return ApiService.post("purchase-orders/extract-excel", params, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  // bulk save
  function bulkAddPurchaseOrder(params: PurchaseOrderExtractedImport[]) {
    return ApiService.post("purchase-orders/bulk-store", params);
  }

  // get materials
  function getMaterials(uuid: string | undefined) {
    return ApiService.query(`purchase-orders/${uuid}/materials`, {});
  }

  return {
    fetchPurchaseOrder,
    detailPurchaseOrder,
    addPurchaseOrder,
    updatePurchaseOrder,
    approvePurchaseOrder,
    getDelivery,
    extractFileUpload,
    bulkAddPurchaseOrder,
    getMaterials,
  };
});
