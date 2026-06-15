import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { LocationParams } from "@/services/location/type";

export const useLocationStore = defineStore("location", () => {
  // fetch data
  function fetchLocation(
    locationParams: LocationParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...locationParams,
      ...apiOptions,
    };

    return ApiService.query("locations", { params });
  }

  return {
    fetchLocation,
  };
});
