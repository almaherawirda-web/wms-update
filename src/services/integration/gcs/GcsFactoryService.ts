import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { GcsFactoryParams } from "@/services/integration/gcs/type";

export const useGcsFactoryStore = defineStore("gcs-factory", () => {
  // fetch data
  function fetchGcsFactory(
    gcsFactoryParams: GcsFactoryParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...gcsFactoryParams,
      ...apiOptions,
    };

    return ApiService.query("third-party/factories", { params });
  }

  return {
    fetchGcsFactory,
  };
});
