import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  MaterialFormTypeForm,
  MaterialFormTypeParams,
} from "@/services/material-form-type/type";

export const useMaterialFormTypeStore = defineStore(
  "material-form-type",
  () => {
    // fetch data
    function fetchMaterialFormType(
      materialFormTypeParams: MaterialFormTypeParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...materialFormTypeParams,
        ...apiOptions,
      };

      return ApiService.query("material-form-types", { params });
    }

    // fetch detail
    function detailMaterialFormType(uuid: string | undefined) {
      return ApiService.get("material-form-types", uuid);
    }

    // add data
    function addMaterialFormType(params: MaterialFormTypeForm) {
      return ApiService.post("material-form-types", params);
    }

    // update data
    function updateMaterialFormType(
      uuid: string | string[] | undefined,
      params: MaterialFormTypeForm
    ) {
      return ApiService.put(`material-form-types/${uuid}`, params);
    }

    // update status
    function updateStatusMaterialFormType(uuid: string, status: boolean) {
      const params = {
        is_active: status,
      };

      return ApiService.patch(`material-form-types/${uuid}`, params);
    }

    // delete data
    function deleteMaterialFormType(uuid: string) {
      return ApiService.delete(`material-form-types/${uuid}`);
    }

    return {
      fetchMaterialFormType,
      detailMaterialFormType,
      addMaterialFormType,
      updateMaterialFormType,
      updateStatusMaterialFormType,
      deleteMaterialFormType,
    };
  }
);
