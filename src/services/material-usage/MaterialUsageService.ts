import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useMaterialUsageStore = defineStore("material-usage", () => {
  function getTippingMaterialUsage(orderNumber: string) {
    const params = {
      order_number: orderNumber,
    };

    return ApiService.query("third-party/tipping-material-usages", { params });
  }

  function getPackagingMaterialUsage(orderNumber: string) {
    const params = {
      order_number: orderNumber,
    };

    return ApiService.query("third-party/packaging-material-usages", {
      params,
    });
  }

  return {
    getTippingMaterialUsage,
    getPackagingMaterialUsage,
  };
});
