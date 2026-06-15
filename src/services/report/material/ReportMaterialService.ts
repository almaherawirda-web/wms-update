import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useReportMaterialStore = defineStore("report-material", () => {
  function getMaterialUsage(
    productionNumber: string,
    materialCategory: string
  ) {
    const params = {
      material_category: materialCategory,
    };

    return ApiService.query(
      `production-numbers/${productionNumber}/material-usage`,
      { params }
    );
  }

  function getFreshMilkReception(productionNumber: string) {
    return ApiService.get(
      `production-numbers/${productionNumber}/fresh-milk-reception`
    );
  }

  function getFreshMilkTransfer(productionNumber: string) {
    return ApiService.get(
      `production-numbers/${productionNumber}/fresh-milk-transfer`
    );
  }

  return {
    getMaterialUsage,
    getFreshMilkReception,
    getFreshMilkTransfer,
  };
});
