import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useWorkstationStore = defineStore("workstation", () => {
  // fetch detail
  function getWorkstationUtility() {
    return ApiService.get("receiving-transactions/workstation-utility");
  }

  return {
    getWorkstationUtility,
  };
});
