import { defineStore } from "pinia";
import type { ZoneType, ZoneTypeParams } from "@/services/zone-type/type";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import ApiService from "@/core/services/ApiService";

export const useZoneTypeStore = defineStore("zone", () => {
  // fetch data
  function fetchZoneType(
    zoneTypeParams: ZoneTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...zoneTypeParams,
      ...apiOptions,
    };

    return ApiService.query("zone-types", { params });
  }

  // fetch detail
  function detailZoneType(uuid: string | undefined) {
    return ApiService.get("zone-types", uuid);
  }

  // add data
  function addZoneType(params: ZoneType) {
    return ApiService.post("zone-types", params);
  }

  // update data
  function updateZoneType(
    uuid: string | string[] | undefined,
    params: ZoneType
  ) {
    return ApiService.put(`zone-types/${uuid}`, params);
  }

  // update status
  function updateStatusZoneType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`zone-types/${uuid}`, params);
  }

  // delete data
  function deleteZoneType(uuid: string) {
    return ApiService.delete(`zone-types/${uuid}`);
  }

  return {
    fetchZoneType,
    detailZoneType,
    addZoneType,
    updateZoneType,
    updateStatusZoneType,
    deleteZoneType,
  };
});
