import type {
  BulkForm,
  IncomingTransaction,
  IncomingTransactionParams,
} from "@/services/incoming-transaction/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useIncomingTransactionStore = defineStore(
  "incoming-transaction",
  () => {
    // fetch data
    function fetchIncomingTransaction(
      incomingTransactionParams: IncomingTransactionParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...incomingTransactionParams,
        ...apiOptions,
      };

      return ApiService.query("incoming-transactions", { params });
    }

    // fetch detail
    function detailIncomingTransaction(uuid: string | undefined) {
      return ApiService.get("incoming-transactions", uuid);
    }

    // add data
    function addIncomingTransaction(params: IncomingTransaction) {
      return ApiService.post("incoming-transactions", params);
    }

    // update data
    function updateIncomingTransaction(
      uuid: string | string[] | undefined,
      params: IncomingTransaction
    ) {
      return ApiService.put(`incoming-transactions/${uuid}`, params);
    }

    // get truck
    function getTruckDelivery(truckNumber: string | undefined) {
      const params = {
        number: truckNumber,
      };

      return ApiService.query(`incoming-transactions/truck`, { params });
    }

    function getDeliveryDocument(docNumber: string | undefined) {
      const params = {
        number: docNumber,
      };

      return ApiService.query(`incoming-transactions/document`, { params });
    }

    function bulkAddIncomingTransaction(params: BulkForm[]) {
      return ApiService.post("incoming-transactions/bulk-store", params);
    }

    // get process
    function processIncomingTransaction(uuid: string | undefined) {
      return ApiService.get(`incoming-transactions/${uuid}/process`);
    }

    return {
      fetchIncomingTransaction,
      detailIncomingTransaction,
      addIncomingTransaction,
      updateIncomingTransaction,
      getTruckDelivery,
      getDeliveryDocument,
      bulkAddIncomingTransaction,
      processIncomingTransaction,
    };
  }
);
