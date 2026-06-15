import type { MaterialSpecificationDetail } from "@/services/material-specification-detail/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useMaterialSpecificationDetailStore = defineStore(
  "material-specification-detail",
  () => {
    // get list
    function getMsd(materialUuid: string | string[] | undefined) {
      return ApiService.get(`materials/${materialUuid}/specifications`);
    }

    // get list
    function getMsdDetail(
      materialUuid: string | string[] | undefined,
      msdUuid: string | undefined
    ) {
      return ApiService.get(
        `materials/${materialUuid}/specifications/${msdUuid}`
      );
    }

    // add data
    function addMsd(materialUuid: string, params: MaterialSpecificationDetail) {
      return ApiService.post(
        `materials/${materialUuid}/specifications`,
        params
      );
    }

    // update status
    function updateStatusMsd(
      materialUuid: string | string[] | undefined,
      uuid: string | string[] | undefined,
      status: boolean
    ) {
      const params = {
        is_active: status,
      };

      return ApiService.patch(
        `materials/${materialUuid}/specifications/${uuid}`,
        params
      );
    }

    // update mandatory
    function updateMandatoryMsd(
      materialUuid: string | string[] | undefined,
      uuid: string | string[] | undefined,
      mandatory: boolean
    ) {
      const params = {
        is_mandatory: mandatory,
      };

      return ApiService.patch(
        `materials/${materialUuid}/specifications/${uuid}/mandatory`,
        params
      );
    }

    // delete data
    function deleteMsd(materialUuid: string, uuid: string | undefined) {
      return ApiService.delete(
        `materials/${materialUuid}/specifications/${uuid}`
      );
    }

    return {
      getMsd,
      getMsdDetail,
      addMsd,
      updateStatusMsd,
      updateMandatoryMsd,
      deleteMsd,
    };
  }
);
