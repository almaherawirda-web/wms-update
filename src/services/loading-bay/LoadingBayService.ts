import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { LoadingBayParams } from "@/services/loading-bay/type";

export const useLoadingBayStore = defineStore("loading-bay", () => {
  // fetch data
  function fetchLoadingBay(
    loadingBayParams: LoadingBayParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...loadingBayParams,
      ...apiOptions,
    };

    return ApiService.query("loading-bays", { params });
  }

  return {
    fetchLoadingBay,
  };
});
