import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { FreshMilkParams } from "@/services/fresh-milk/type";

export const useFreshMilkStore = defineStore("fresh-milk", () => {
  // fetch data
  function fetchFreshMilk(
    freshMilkParams: FreshMilkParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...freshMilkParams,
      ...apiOptions,
    };

    return ApiService.query("raw-materials/fresh-milks", { params });
  }

  return {
    fetchFreshMilk,
  };
});
