import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useSummaryStore = defineStore("summary", () => {
  // fetch detail
  function getMaterialCategory() {
    return ApiService.get("summary/material-category");
  }

  function getPallet(location: string, material: string, palletType: string) {
    const params = {
      location,
      material,
      pallet_type: palletType,
    };

    return ApiService.query("summary/pallet-by-location", { params });
  }

  return {
    getMaterialCategory,
    getPallet,
  };
});
