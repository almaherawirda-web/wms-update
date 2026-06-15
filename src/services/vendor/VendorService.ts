import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { BulkForm } from "@/services/incoming-transaction/type";

export const useVendorStore = defineStore("vendor", () => {
  function detailPurchaseOrder(poNumber: string) {
    return ApiService.query(`public/purchase-orders?po=${poNumber}`, {});
  }

  function getPurchaseOrderDelivery(uuid: string) {
    return ApiService.get(`public/purchase-orders/${uuid}/delivery`);
  }

  function bulkAddIncomingTransaction(params: BulkForm[]) {
    return ApiService.post("public/incoming-transactions/bulk-store", params);
  }

  return {
    detailPurchaseOrder,
    getPurchaseOrderDelivery,
    bulkAddIncomingTransaction,
  };
});
