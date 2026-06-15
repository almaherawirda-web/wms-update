import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import type { QualityForm } from "@/services/receiving-transaction-quality/type";

export const useReceivingTransactionQualityStore = defineStore(
  "receiving-transaction-quality",
  () => {
    // get by receiving
    function getQuality(uuidReceiving: string | undefined) {
      return ApiService.get(`receiving-transactions/${uuidReceiving}/quality`);
    }

    // add data
    function storeQuality(
      uuid: string | string[] | undefined,
      params: QualityForm[]
    ) {
      return ApiService.post(`receiving-transactions/${uuid}/quality`, params);
    }

    // lock data
    function lockQuality(uuid: string) {
      return ApiService.patch(
        `receiving-transactions/${uuid}/quality-lock`,
        {}
      );
    }

    // final data
    function finalQuality(uuid: string, lot: string, sample: string) {
      return ApiService.patch(`receiving-transactions/${uuid}/quality-final`, {
        lot: lot,
        sample: sample,
      });
    }

    // get pallet on floor
    function getPalletQc(pallet: string, lot: string, qualityId: string) {
      const params = {
        pallet,
        lot,
        quality: qualityId,
      };

      return ApiService.query(`receiving-transactions/pallet-for-qc`, {
        params,
      });
    }

    return {
      getQuality,
      storeQuality,
      lockQuality,
      finalQuality,
      getPalletQc,
    };
  }
);
