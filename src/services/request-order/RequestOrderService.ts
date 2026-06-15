import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import type { FirstRequestOrderForm } from "@/services/request-order/type";
import type { DeliveryOrderList } from "@/services/delivery-order/type";

export const useRequestOrderStore = defineStore("request-order", () => {
  // first request order in receiving
  function storeFirstRequestOrderIn(params: FirstRequestOrderForm) {
    return ApiService.post(`request-orders/first`, params);
  }

  // get first request order in receiving
  function getFirstRequestOrderIn(receivingTransactionUuid: string) {
    return ApiService.query(
      `request-orders/first?receiving=${receivingTransactionUuid}`,
      {}
    );
  }

  function storeDeliveryOrder(params: DeliveryOrderList) {
    return ApiService.post(`request-orders/delivery-order`, params);
  }

  return {
    storeFirstRequestOrderIn,
    getFirstRequestOrderIn,
    storeDeliveryOrder,
  };
});
