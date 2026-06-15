import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import type { ReceivingTransactionParams } from "@/services/receiving-transaction/type";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Options } from "@/core/types";

export const useReceivingTransactionStore = defineStore(
  "receiving-transaction",
  () => {
    // fetch data
    function fetchReceivingTransaction(
      receivingTransactionParams: ReceivingTransactionParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...receivingTransactionParams,
        ...apiOptions,
      };

      return ApiService.query("receiving-transactions", { params });
    }

    // fetch detail
    function detailReceivingTransaction(uuid: string | undefined) {
      return ApiService.get("receiving-transactions", uuid);
    }

    // get today truck list
    function getTodayTruckList() {
      return ApiService.get("receiving-transactions/today-truck-list");
    }

    // get truck
    function getMaterialId(materialId: string | string[]) {
      const params = {
        number: materialId,
      };

      return ApiService.query(`receiving-transactions/material-id`, { params });
    }

    /** Deprecated **/
    // update status
    function updateStatus(uuid: string, step: string) {
      return ApiService.patch(`receiving-transactions/${uuid}/next`, {
        step: step,
      });
    }
    /** End **/

    // step approvement
    function approveProcess(uuid: string) {
      return ApiService.patch(`receiving-transactions/${uuid}/approve`, {});
    }

    // get qrcode
    function generateQrcode(code: string | undefined) {
      return ApiService.get(`/qr-code/generate/${code}`, "", {
        responseType: "blob",
      });
    }

    // get rack location
    function getRackLocation(uuid: string) {
      return ApiService.get(`receiving-transactions/${uuid}/rack-location`);
    }

    // get rack location
    function getTankLocation(uuid: string) {
      return ApiService.get(`receiving-transactions/${uuid}/tank-location`);
    }

    return {
      fetchReceivingTransaction,
      detailReceivingTransaction,
      getMaterialId,
      updateStatus, // Deprecated
      getTodayTruckList,
      approveProcess,
      generateQrcode,
      getRackLocation,
      getTankLocation,
    };
  }
);
