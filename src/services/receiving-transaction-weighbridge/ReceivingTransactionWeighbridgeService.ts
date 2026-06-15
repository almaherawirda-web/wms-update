import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import type { ReceivingTransactionWeighbridge } from "@/services/receiving-transaction-weighbridge/type";

export const useReceivingTransactionWeighbridgeStore = defineStore(
  "receiving-transaction-weighbridge",
  () => {
    // get by receiving
    function getWeighbridge(uuidReceiving: string | undefined) {
      return ApiService.get(
        `receiving-transactions/${uuidReceiving}/weighbridge`
      );
    }

    // add data
    function storeWeighbridge(
      uuid: string | string[] | undefined,
      params: ReceivingTransactionWeighbridge
    ) {
      return ApiService.post(
        `receiving-transactions/${uuid}/weighbridge`,
        params
      );
    }

    return {
      getWeighbridge,
      storeWeighbridge,
    };
  }
);
