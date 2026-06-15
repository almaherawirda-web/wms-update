import type { Factory, FactoryParams } from "@/services/factory/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useFactoryStore = defineStore("factory", () => {
  // fetch data
  function fetchFactory(
    factoryParams: FactoryParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...factoryParams,
      ...apiOptions,
    };

    return ApiService.query("factories", { params });
  }

  // fetch detail
  function detailFactory(uuid: string | undefined) {
    return ApiService.get("factories", uuid);
  }

  // add data
  function addFactory(params: Factory) {
    return ApiService.post("factories", params);
  }

  // update data
  function updateFactory(uuid: string | string[] | undefined, params: Factory) {
    return ApiService.put(`factories/${uuid}`, params);
  }

  // update status
  function updateStatusFactory(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`factories/${uuid}`, params);
  }

  // update setting
  function updateSettingFactory(uuid: string, value: string, gap: string) {
    const params = {
      receiving_count_by: value,
      gap_tolerance: gap,
    };

    return ApiService.patch(`factories/${uuid}/setting`, params);
  }

  // delete data
  function deleteFactory(uuid: string) {
    return ApiService.delete(`factories/${uuid}`);
  }

  return {
    fetchFactory,
    detailFactory,
    addFactory,
    updateFactory,
    updateStatusFactory,
    updateSettingFactory,
    deleteFactory,
  };
});
