import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  ProductionStagingArea,
  ProductionStagingAreaMaterialSettingForm,
  ProductionStagingAreaParams,
} from "@/services/production-staging-area/type";

export const useProductionStagingAreaStore = defineStore(
  "production-staging-area",
  () => {
    // fetch data
    function fetchPsa(
      productionStagingAreaParams: ProductionStagingAreaParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...productionStagingAreaParams,
        ...apiOptions,
      };

      return ApiService.query("production-staging-areas", { params });
    }

    // fetch detail
    function detailPsa(uuid: string | undefined) {
      return ApiService.get("production-staging-areas", uuid);
    }

    // add data
    function addPsa(params: ProductionStagingArea) {
      return ApiService.post("production-staging-areas", params);
    }

    // update data
    function updatePsa(
      uuid: string | string[] | undefined,
      params: ProductionStagingArea
    ) {
      return ApiService.put(`production-staging-areas/${uuid}`, params);
    }

    // update status
    function updateStatusPsa(uuid: string, status: boolean) {
      const params = {
        is_active: status,
      };

      return ApiService.patch(`production-staging-areas/${uuid}`, params);
    }

    // delete data
    function deletePsa(uuid: string) {
      return ApiService.delete(`production-staging-areas/${uuid}`);
    }

    // get by code
    function getPsaByCode(code: string) {
      return ApiService.query(
        `production-staging-areas/get-by-code?code=${code}`,
        {}
      );
    }

    // Material setting
    function getMaterialSettingList(uuid: string) {
      return ApiService.get(
        `production-staging-areas/${uuid}/material-setting`
      );
    }

    function updateMaterialSettingAvailability(
      uuid: string,
      params: ProductionStagingAreaMaterialSettingForm
    ) {
      return ApiService.put(
        `production-staging-areas/${uuid}/material-setting`,
        params
      );
    }

    return {
      fetchPsa,
      addPsa,
      detailPsa,
      updatePsa,
      updateStatusPsa,
      deletePsa,
      getPsaByCode,
      getMaterialSettingList,
      updateMaterialSettingAvailability,
    };
  }
);
