import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  FinishedGoodsSamplingForm,
  FinishedGoodsSamplingParams,
} from "@/services/sampling-product/type";

export const useSamplingProductStore = defineStore("sampling-product", () => {
  // fetch data
  function fetchSamplingProduct(
    finishedGoodsBookingParams: FinishedGoodsSamplingParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...finishedGoodsBookingParams,
      ...apiOptions,
    };

    return ApiService.query("finished-goods-samplings", { params });
  }

  // fetch detail
  function detailSamplingProduct(uuid: string | undefined) {
    return ApiService.get("finished-goods-samplings", uuid);
  }

  // add data
  function addSamplingProduct(params: FinishedGoodsSamplingForm) {
    return ApiService.post("finished-goods-samplings", params);
  }

  return {
    fetchSamplingProduct,
    detailSamplingProduct,
    addSamplingProduct,
  };
});
