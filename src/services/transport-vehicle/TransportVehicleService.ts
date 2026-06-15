import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  TransportVehicleForm,
  TransportVehicleParams,
} from "@/services/transport-vehicle/type";

export const useTransportVehicleStore = defineStore("transport-vehicle", () => {
  // fetch data
  function fetchTransportVehicle(
    transportVehicleParams: TransportVehicleParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...transportVehicleParams,
      ...apiOptions,
    };

    return ApiService.query("transport-vehicles", { params });
  }

  // fetch detail
  function detailTransportVehicle(uuid: string | undefined) {
    return ApiService.get("transport-vehicles", uuid);
  }

  // add data
  function addTransportVehicle(params: TransportVehicleForm) {
    return ApiService.post("transport-vehicles", params);
  }

  // update data
  function updateTransportVehicle(
    uuid: string | string[] | undefined,
    params: TransportVehicleForm
  ) {
    return ApiService.put(`transport-vehicles/${uuid}`, params);
  }

  // update status
  function updateStatusTransportVehicle(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`transport-vehicles/${uuid}`, params);
  }

  // delete data
  function deleteTransportVehicle(uuid: string) {
    return ApiService.delete(`transport-vehicles/${uuid}`);
  }

  // public API
  // fetch data
  function openFetchTransportVehicle(
    transportVehicleParams: TransportVehicleParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...transportVehicleParams,
      ...apiOptions,
    };

    return ApiService.query("public/transport-vehicles", { params });
  }

  return {
    fetchTransportVehicle,
    detailTransportVehicle,
    addTransportVehicle,
    updateTransportVehicle,
    updateStatusTransportVehicle,
    deleteTransportVehicle,
    openFetchTransportVehicle,
  };
});
