import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useReportFreshMilkStore = defineStore("report-fresh-milk", () => {
  function getTankInformation(tankNumber: string) {
    return ApiService.get("warehouses/report-fresh-milk", tankNumber);
  }

  function getReceptions(tankNumber: string) {
    return ApiService.get(
      `warehouses/report-fresh-milk/${tankNumber}/reception`
    );
  }

  function getTransfers(tankNumber: string) {
    return ApiService.get(
      `warehouses/report-fresh-milk/${tankNumber}/transfer`
    );
  }

  function getFinalSpec(tankNumber: string) {
    return ApiService.get(
      `warehouses/report-fresh-milk/${tankNumber}/final-spec`
    );
  }

  return {
    getTankInformation,
    getReceptions,
    getTransfers,
    getFinalSpec,
  };
});
