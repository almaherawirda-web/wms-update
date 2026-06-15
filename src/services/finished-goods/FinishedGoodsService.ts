import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  FinishedGoodsForm,
  FinishedGoodsPalletForm,
  FinishedGoodsParams,
  FinishedGoodsWarehouseParams,
  IsolationStatusForm,
} from "@/services/finished-goods/type";

export const useFinishedGoodsStore = defineStore("finished-goods", () => {
  // fetch data
  function fetchFinishedGoods(
    finishedGoodsParams: FinishedGoodsParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...finishedGoodsParams,
      ...apiOptions,
    };

    return ApiService.query("finished-goods", { params });
  }

  // fetch detail
  function detailFinishedGoods(uuid: string | undefined) {
    return ApiService.get("finished-goods", uuid);
  }

  // add data
  function addFinishedGoods(params: FinishedGoodsForm) {
    return ApiService.post("finished-goods", params);
  }

  // add data
  function addFinishedGoodsPallet(params: FinishedGoodsPalletForm) {
    return ApiService.post("finished-goods/pallet", params);
  }

  // update data
  function updateFinishedGoods(
    uuid: string | string[] | undefined,
    params: FinishedGoodsForm
  ) {
    return ApiService.put(`finished-goods/${uuid}`, params);
  }

  // extract file upload
  function extractFileUpload(params: FormData) {
    return ApiService.post("finished-goods/extract-excel", params, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  // bulk save
  function bulkAddFinishedGoods(batch: string, type: string) {
    return ApiService.post("finished-goods/bulk-store", {
      batch: batch,
      type: type,
    });
  }

  function fetchFinishedGoodsPallet(
    finishedGoodsParams: FinishedGoodsParams,
    options?: Options,
    productionId?: string | null
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...finishedGoodsParams,
      ...apiOptions,
    };

    if (productionId) {
      return ApiService.query(`finished-goods/${productionId}/pallet`, {
        params,
      });
    } else {
      return ApiService.query(`finished-goods/pallet`, {
        params,
      });
    }
  }

  function fetchFinishedGoodsCarton(
    finishedGoodsParams: FinishedGoodsParams,
    options?: Options,
    palletId?: string
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...finishedGoodsParams,
      ...apiOptions,
    };

    return ApiService.query(`finished-goods/${palletId}/carton`, { params });
  }

  // fetch filter
  function getPalletFilter() {
    return ApiService.get("finished-goods/pallet-filter");
  }

  // fetch production detail
  function getProductionDetail(number: string | undefined) {
    const params = {
      number,
    };
    return ApiService.query("finished-goods/production-detail", { params });
  }

  function getScannedPallet(id: string | undefined) {
    const params = {
      id,
    };
    return ApiService.query("finished-goods/scanned-pallet", { params });
  }

  function getScannedCarton(id: string | undefined) {
    const params = {
      id,
    };
    return ApiService.query("finished-goods/scanned-carton", { params });
  }

  function getProductIdList(productionNumber: string | undefined) {
    const params = {
      production_number: productionNumber,
    };
    return ApiService.query("finished-goods/product-id-list", { params });
  }

  function fetchIsolationPallet(
    finishedGoodsParams: FinishedGoodsParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...finishedGoodsParams,
      ...apiOptions,
    };

    return ApiService.query(`finished-goods-isolations`, {
      params,
    });
  }

  // fetch detail
  function detailIsolationPallet(uuid: string | undefined) {
    return ApiService.get("finished-goods-isolations", uuid);
  }

  function updateIsolationPallet(params: IsolationStatusForm, pallet: string) {
    return ApiService.post(`finished-goods-isolations/${pallet}`, params);
  }

  function attachmentUpload(params: FormData) {
    return ApiService.post(`receiving-transactions/store-attachment`, params, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  // Warehouse
  function fetchFinishedGoodsWarehouse(
    finishedGoodsWarehouseParams: FinishedGoodsWarehouseParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...finishedGoodsWarehouseParams,
      ...apiOptions,
    };

    return ApiService.query("finished-goods/warehouses", { params });
  }

  function stockInformation() {
    return ApiService.get(`finished-goods/stock-information`);
  }

  return {
    fetchFinishedGoods,
    detailFinishedGoods,
    addFinishedGoods,
    addFinishedGoodsPallet,
    updateFinishedGoods,
    extractFileUpload,
    bulkAddFinishedGoods,
    fetchFinishedGoodsPallet,
    fetchFinishedGoodsCarton,
    getPalletFilter,
    getProductionDetail,
    getScannedPallet,
    getScannedCarton,
    getProductIdList,
    fetchIsolationPallet,
    detailIsolationPallet,
    updateIsolationPallet,
    attachmentUpload,
    fetchFinishedGoodsWarehouse,
    stockInformation,
  };
});
