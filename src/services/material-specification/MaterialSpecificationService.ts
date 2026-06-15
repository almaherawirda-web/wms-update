import type {
  MaterialSpecification,
  MaterialSpecificationParams,
} from "@/services/material-specification/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useMaterialSpecificationStore = defineStore(
  "material-specification",
  () => {
    // fetch data
    function fetchMaterialSpecification(
      materialSpecificationParams: MaterialSpecificationParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...materialSpecificationParams,
        ...apiOptions,
      };

      return ApiService.query("material-specifications", { params });
    }

    // fetch detail
    function detailMaterialSpecification(uuid: string | undefined) {
      return ApiService.get("material-specifications", uuid);
    }

    // add data
    function addMaterialSpecification(params: MaterialSpecification) {
      return ApiService.post("material-specifications", params);
    }

    // update data
    function updateMaterialSpecification(
      uuid: string | string[] | undefined,
      params: MaterialSpecification
    ) {
      return ApiService.put(`material-specifications/${uuid}`, params);
    }

    // update status
    function updateStatusMaterialSpecification(uuid: string, status: boolean) {
      const params = {
        is_active: status,
      };

      return ApiService.patch(`material-specifications/${uuid}`, params);
    }

    // delete data
    function deleteMaterialSpecification(uuid: string) {
      return ApiService.delete(`material-specifications/${uuid}`);
    }

    function getOperation() {
      return ApiService.get("operation-list");
    }

    return {
      fetchMaterialSpecification,
      detailMaterialSpecification,
      addMaterialSpecification,
      updateMaterialSpecification,
      updateStatusMaterialSpecification,
      deleteMaterialSpecification,
      getOperation,
    };
  }
);
