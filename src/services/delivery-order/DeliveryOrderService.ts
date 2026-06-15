import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useDeliveryOrderStore = defineStore("delivery-order", () => {
  function getListByPsa() {
    return ApiService.get(`delivery-orders/list-by-psa`);
  }

  function getDetailOrderByPallet(pallet: string) {
    return ApiService.query(`delivery-orders/detail?pallet=${pallet}`, {});
  }

  // finish order and forklift job
  function finishOrder(pallet: string) {
    const params = {
      pallet: pallet,
    };

    return ApiService.patch(`delivery-orders/finish-delivery`, params);
  }

  return {
    getListByPsa,
    getDetailOrderByPallet,
    finishOrder,
  };
});
