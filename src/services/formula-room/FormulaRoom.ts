import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  FormulaRoomForm,
  FormulaRoomParams,
} from "@/services/formula-room/type";

export const useFormulaRoomStore = defineStore("formula-room", () => {
  // fetch data
  function fetchFormulaRoom(
    formulaRoomParams: FormulaRoomParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...formulaRoomParams,
      ...apiOptions,
    };

    return ApiService.query("formula-rooms", { params });
  }

  // fetch detail
  function detailFormulaRoom(uuid: string | undefined) {
    return ApiService.get("formula-rooms", uuid);
  }

  // add data
  function addFormulaRoom(params: FormulaRoomForm) {
    return ApiService.post("formula-rooms", params);
  }

  // update data
  function updateFormulaRoom(
    uuid: string | string[] | undefined,
    params: FormulaRoomForm
  ) {
    return ApiService.put(`formula-rooms/${uuid}`, params);
  }

  // update status
  function updateStatusFormulaRoom(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`formula-rooms/${uuid}`, params);
  }

  // delete data
  function deleteFormulaRoom(uuid: string) {
    return ApiService.delete(`formula-rooms/${uuid}`);
  }

  return {
    fetchFormulaRoom,
    addFormulaRoom,
    detailFormulaRoom,
    updateFormulaRoom,
    updateStatusFormulaRoom,
    deleteFormulaRoom,
  };
});
