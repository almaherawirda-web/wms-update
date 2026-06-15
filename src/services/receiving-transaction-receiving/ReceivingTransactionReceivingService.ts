import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import type { ReceivingTransactionForm } from "@/services/receiving-transaction-receiving/type";

export const useReceivingTransactionReceivingStore = defineStore(
  "receiving-transaction-receiving",
  () => {
    // get by receiving
    function getReceiving(uuidReceiving: string | undefined) {
      return ApiService.get(
        `receiving-transactions/${uuidReceiving}/receiving`
      );
    }

    // add data
    function storeReceiving(
      uuid: string | string[] | undefined,
      params: ReceivingTransactionForm
    ) {
      return ApiService.post(
        `receiving-transactions/${uuid}/receiving`,
        params
      );
    }

    // add data
    function storeReceivingTank(
      uuid: string | string[] | undefined,
      params: ReceivingTransactionForm
    ) {
      return ApiService.post(
        `receiving-transactions/${uuid}/receiving-tank`,
        params
      );
    }

    return {
      getReceiving,
      storeReceiving,
      storeReceivingTank,
    };
  }
);
