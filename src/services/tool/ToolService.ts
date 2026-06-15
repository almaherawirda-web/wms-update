import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useToolStore = defineStore("tool", () => {
  // Read Vehicle Number
  function readVehicleNumber(params: FormData) {
    return ApiService.post(`tools/read-vehicle-number`, params, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  }

  return {
    readVehicleNumber,
  };
});
