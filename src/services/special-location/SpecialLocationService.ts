import type {
  SpecialLocation,
  SpecialLocationParams,
} from "@/services/special-location/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useSpecialLocationStore = defineStore("special-location", () => {
  function fetchSpecialLocation(
    warehouseUuid: string,
    params: SpecialLocationParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    return ApiService.query(`warehouses/${warehouseUuid}/special-locations`, {
      params: { ...params, ...apiOptions },
    });
  }

  function detailSpecialLocation(warehouseUuid: string, uuid: string) {
    return ApiService.get(
      `warehouses/${warehouseUuid}/special-locations`,
      uuid
    );
  }

  function addSpecialLocation(warehouseUuid: string, params: SpecialLocation) {
    return ApiService.post(
      `warehouses/${warehouseUuid}/special-locations`,
      params
    );
  }

  function updateSpecialLocation(
    warehouseUuid: string,
    uuid: string,
    params: SpecialLocation
  ) {
    return ApiService.put(
      `warehouses/${warehouseUuid}/special-locations/${uuid}`,
      params
    );
  }

  function deleteSpecialLocation(warehouseUuid: string, uuid: string) {
    return ApiService.delete(
      `warehouses/${warehouseUuid}/special-locations/${uuid}`
    );
  }

  return {
    fetchSpecialLocation,
    detailSpecialLocation,
    addSpecialLocation,
    updateSpecialLocation,
    deleteSpecialLocation,
  };
});
