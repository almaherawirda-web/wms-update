import { defineStore } from "pinia";
import type {
  TemperatureParams,
  Temperature,
} from "@/services/temperature/type";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import ApiService from "@/core/services/ApiService";

export const useTemperatureStore = defineStore("temperature", () => {
  // fetch data
  function fetchTemperature(
    temperatureParams: TemperatureParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...temperatureParams,
      ...apiOptions,
    };

    return ApiService.query("temperatures", { params });
  }

  // fetch detail
  function detailTemperature(uuid: string | undefined) {
    return ApiService.get("temperatures", uuid);
  }

  // add data
  function addTemperature(params: Temperature) {
    return ApiService.post("temperatures", params);
  }

  // update data
  function updateTemperature(
    uuid: string | string[] | undefined,
    params: Temperature
  ) {
    return ApiService.put(`temperatures/${uuid}`, params);
  }

  // update status
  function updateStatusTemperature(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`temperatures/${uuid}`, params);
  }

  // delete data
  function deleteTemperature(uuid: string) {
    return ApiService.delete(`temperatures/${uuid}`);
  }

  return {
    fetchTemperature,
    detailTemperature,
    addTemperature,
    updateTemperature,
    updateStatusTemperature,
    deleteTemperature,
  };
});
