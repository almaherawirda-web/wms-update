import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { GcsProductionAreaParams } from "@/services/integration/gcs/type";

export const useGcsProductionAreaStore = defineStore(
  "gcs-production-area",
  () => {
    // fetch data
    function fetchGcsProductionArea(
      gcsProductionAreaParams: GcsProductionAreaParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...gcsProductionAreaParams,
        ...apiOptions,
      };

      return ApiService.query("third-party/production-areas", { params });
    }

    return {
      fetchGcsProductionArea,
    };
  }
);
