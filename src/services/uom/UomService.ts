import type { Uom, UomParams } from "@/services/uom/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useUomStore = defineStore("uom", () => {
  // fetch data
  function fetchUom(uomParams: UomParams, options?: Options): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...uomParams,
      ...apiOptions,
    };

    return ApiService.query("uom", { params });
  }

  // fetch detail
  function detailUom(uuid: string | undefined) {
    return ApiService.get("uom", uuid);
  }

  // add data
  function addUom(params: Uom) {
    return ApiService.post("uom", params);
  }

  // update data
  function updateUom(uuid: string | string[] | undefined, params: Uom) {
    return ApiService.put(`uom/${uuid}`, params);
  }

  // update status
  function updateStatusUom(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`uom/${uuid}`, params);
  }

  // delete data
  function deleteUom(uuid: string) {
    return ApiService.delete(`uom/${uuid}`);
  }

  return {
    fetchUom,
    detailUom,
    addUom,
    updateUom,
    updateStatusUom,
    deleteUom,
  };
});
