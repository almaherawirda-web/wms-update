import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  DispatchOrderForm,
  DispatchOrderParams,
  DispatchOrderSecurityForm,
  DispatchOrderWeighbridgeForm,
} from "@/services/dispatch-order/type";

export const useDispatchOrderStore = defineStore("dispatch-order", () => {
  // fetch data
  function fetchOrder(
    dispatchOrderParams: DispatchOrderParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...dispatchOrderParams,
      ...apiOptions,
    };

    return ApiService.query("dispatch-orders", { params });
  }

  // fetch detail
  function detailOrder(uuid: string | undefined) {
    return ApiService.get("dispatch-orders", uuid);
  }

  // add data
  function addOrder(params: DispatchOrderForm) {
    return ApiService.post("dispatch-orders", params);
  }

  // update data
  function updateOrder(
    uuid: string | string[] | undefined,
    params: DispatchOrderForm
  ) {
    return ApiService.put(`dispatch-orders/${uuid}`, params);
  }

  // update status
  function updateStatusOrder(
    uuid: string | string[] | undefined,
    status: boolean
  ) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`dispatch-orders/${uuid}`, params);
  }

  // delete data
  function deleteOrder(uuid: string) {
    return ApiService.delete(`dispatch-orders/${uuid}`);
  }

  // fetch carton
  function fetchOrderCarton(
    dispatchOrderParams: DispatchOrderParams,
    options?: Options,
    uuid?: string | undefined
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...dispatchOrderParams,
      ...apiOptions,
    };

    return ApiService.query(`dispatch-orders/${uuid}/carton`, {
      params,
    });
  }

  // fetch pallet
  function fetchOrderPallet(
    dispatchOrderParams: DispatchOrderParams,
    options?: Options,
    uuid?: string | undefined
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...dispatchOrderParams,
      ...apiOptions,
    };

    return ApiService.query(`dispatch-orders/${uuid}/pallet`, {
      params,
    });
  }

  function getDetailByTruck(truckNumber: string | undefined) {
    const params = {
      number: truckNumber,
    };

    return ApiService.query(`dispatch-orders/truck`, { params });
  }

  function getDetailByNumber(dispatchNumber: string | string[]) {
    const params = {
      number: dispatchNumber,
    };

    return ApiService.query(`dispatch-orders/dispatch`, { params });
  }

  function approveProcess(uuid: string) {
    return ApiService.patch(`dispatch-orders/${uuid}/approve`, {});
  }

  function getWarehouseLoadingBay(uuid: string) {
    return ApiService.get(`dispatch-orders/${uuid}/loading-bay`);
  }

  function storeSecurity(uuid: string, params: DispatchOrderSecurityForm) {
    return ApiService.post(`dispatch-orders/${uuid}/store-security`, params);
  }

  function storeWeighbridge(
    uuid: string,
    params: DispatchOrderWeighbridgeForm
  ) {
    return ApiService.post(`dispatch-orders/${uuid}/store-weighbridge`, params);
  }

  function getDetailStock(
    factoryUuid: string,
    date: string,
    requestType: string
  ) {
    const params = {
      factory: factoryUuid,
      date: date,
      request_type: requestType,
    };

    return ApiService.query("dispatch-orders/stock", {
      params,
    });
  }

  function loadingQrScan(uuid: string, qrValue: string) {
    const params = {
      value: qrValue,
    };

    return ApiService.query(`dispatch-orders/${uuid}/scan-qrcode`, { params });
  }

  return {
    fetchOrder,
    detailOrder,
    addOrder,
    updateOrder,
    updateStatusOrder,
    deleteOrder,
    fetchOrderCarton,
    getDetailByTruck,
    getDetailByNumber,
    getDetailStock,
    approveProcess,
    getWarehouseLoadingBay,
    storeSecurity,
    storeWeighbridge,
    loadingQrScan,
    fetchOrderPallet,
  };
});
