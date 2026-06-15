import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { WebSettingForm } from "@/services/web-setting/type";

export const useWebSettingStore = defineStore("web-setting", () => {
  // fetch detail
  function detailGeneral() {
    return ApiService.get("web-settings/general");
  }

  function detailAppearance() {
    return ApiService.get("web-settings/general");
  }

  // add data
  function updateSetting(params: WebSettingForm) {
    return ApiService.put("web-settings", params);
  }

  return {
    detailGeneral,
    detailAppearance,
    updateSetting,
  };
});
