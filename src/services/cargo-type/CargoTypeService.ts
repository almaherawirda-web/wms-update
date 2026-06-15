import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  CargoTypeForm,
  CargoTypeParams,
} from "@/services/cargo-type/type";

export const useCargoTypeStore = defineStore("cargo-type", () => {
  // fetch data
  function fetchCargoType(
    cargoTypeParams: CargoTypeParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...cargoTypeParams,
      ...apiOptions,
    };

    return ApiService.query("cargo-types", { params });
  }

  // fetch detail
  function detailCargoType(uuid: string | undefined) {
    return ApiService.get("cargo-types", uuid);
  }

  // add data
  function addCargoType(params: CargoTypeForm) {
    return ApiService.post("cargo-types", params);
  }

  // update data
  function updateCargoType(
    uuid: string | string[] | undefined,
    params: CargoTypeForm
  ) {
    return ApiService.put(`cargo-types/${uuid}`, params);
  }

  // update status
  function updateStatusCargoType(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`cargo-types/${uuid}`, params);
  }

  // delete data
  function deleteCargoType(uuid: string) {
    return ApiService.delete(`cargo-types/${uuid}`);
  }

  return {
    fetchCargoType,
    detailCargoType,
    addCargoType,
    updateCargoType,
    updateStatusCargoType,
    deleteCargoType,
  };
});
