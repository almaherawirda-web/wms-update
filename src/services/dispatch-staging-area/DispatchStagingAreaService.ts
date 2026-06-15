import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { DispatchStagingAreaParams } from "@/services/dispatch-staging-area/type";

export const useDispatchStagingAreaStore = defineStore(
  "dispatch-staging-area",
  () => {
    // fetch data
    function fetchCarton(
      dispatchStagingAreaParams: DispatchStagingAreaParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...dispatchStagingAreaParams,
        ...apiOptions,
      };

      return ApiService.query("dispatch-staging-areas", { params });
    }

    return {
      fetchCarton,
    };
  }
);
