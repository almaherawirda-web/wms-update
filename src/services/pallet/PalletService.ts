import type { Pallet, PalletParams } from "@/services/pallet/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const usePalletStore = defineStore("pallet", () => {
  // fetch data
  function fetchPallet(
    palletParams: PalletParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...palletParams,
      ...apiOptions,
    };

    return ApiService.query("pallets", { params });
  }

  // fetch detail
  function detailPallet(uuid: string | undefined) {
    return ApiService.get("pallets", uuid);
  }

  // add data
  function addPallet(params: Pallet) {
    return ApiService.post("pallets", params);
  }

  // update data
  function updatePallet(uuid: string | string[] | undefined, params: Pallet) {
    return ApiService.put(`pallets/${uuid}`, params);
  }

  // update status
  function updateStatusPallet(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`pallets/${uuid}`, params);
  }

  // delete data
  function deletePallet(uuid: string) {
    return ApiService.delete(`pallets/${uuid}`);
  }

  //
  function getPalletMapping(materials: string[]) {
    const params = new URLSearchParams();
    materials.forEach((material) => params.append("materials[]", material));

    return ApiService.query(
      `pallets/get-pallet-mapping?${params.toString()}`,
      {}
    );
  }

  function getPalletByLocation(location: string) {
    const params = new URLSearchParams();
    params.append("location", location);

    return ApiService.query(
      `pallets/get-pallet-by-location?${params.toString()}`,
      {}
    );
  }

  function getPalletMaterial(material: string) {
    const params = new URLSearchParams();
    params.append("material_id", material);

    return ApiService.query(
      `pallets/get-pallet-material?${params.toString()}`,
      {}
    );
  }

  function getAvailablePalletOnRack(warehouse: string) {
    const params = new URLSearchParams();
    params.append("warehouse", warehouse);

    return ApiService.query(
      `pallets/get-available-pallet-on-rack?${params.toString()}`,
      {}
    );
  }

  // show summary
  function summaryPallet() {
    return ApiService.get("pallets/summary");
  }

  // show summary material
  function summaryPalletMaterial(materialUuid: string | string[]) {
    return ApiService.query(`pallets/summary?material=${materialUuid}`, {});
  }

  // show summary psa material
  function summaryPalletPsaMaterial(psaUuid: string | string[]) {
    return ApiService.query(`pallets/summary?psa=${psaUuid}`, {});
  }

  return {
    fetchPallet,
    detailPallet,
    addPallet,
    updatePallet,
    updateStatusPallet,
    deletePallet,
    getPalletMapping,
    getPalletByLocation,
    getPalletMaterial,
    getAvailablePalletOnRack,
    summaryPallet,
    summaryPalletMaterial,
    summaryPalletPsaMaterial,
  };
});
