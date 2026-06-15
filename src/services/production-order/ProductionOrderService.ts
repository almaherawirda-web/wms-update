import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  ProductionOrderMaterialForm,
  ProductionOrderParams,
} from "@/services/production-order/type";
import type { DeliveryOrderForm } from "@/services/delivery-order/type";

export const useProductionOrderStore = defineStore("production-order", () => {
  // fetch data
  function fetchProductionOrder(
    productionOrderParams: ProductionOrderParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...productionOrderParams,
      ...apiOptions,
    };

    return ApiService.query("production-orders", { params });
  }

  // fetch detail
  function detailProductionOrder(uuid: string | undefined) {
    return ApiService.get("production-orders", uuid);
  }

  // fetch material request list
  function getMaterialRequestList(uuid: string) {
    return ApiService.get(`production-orders/${uuid}/material`);
  }

  // fetch psa information
  function getStagingAreaInformation(uuid: string) {
    return ApiService.get(`production-orders/${uuid}/staging-area`);
  }

  // fetch confirmation request list
  function getConfirmationList(uuid: string) {
    return ApiService.get(`production-orders/${uuid}/confirmation`);
  }

  // get qrcode
  function generateQrcode(code: string | undefined) {
    return ApiService.get(`/qr-code/generate/${code}`, "", {
      responseType: "blob",
    });
  }

  function addDeliveryOrder(
    uuid: string | undefined,
    params: DeliveryOrderForm
  ) {
    return ApiService.post(`production-orders/${uuid}/delivery-order`, params);
  }

  function getDeliveryOrder(uuid: string | undefined) {
    return ApiService.get(`production-orders/${uuid}/delivery-order`);
  }

  function confirmMaterialRequest(
    uuid: string,
    params: ProductionOrderMaterialForm[]
  ) {
    return ApiService.post(
      `production-orders/${uuid}/confirm-material-request`,
      params
    );
  }

  return {
    fetchProductionOrder,
    detailProductionOrder,
    getMaterialRequestList,
    getStagingAreaInformation,
    getConfirmationList,
    generateQrcode,
    addDeliveryOrder,
    getDeliveryOrder,
    confirmMaterialRequest,
  };
});
