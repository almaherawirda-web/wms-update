import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useDashboardStore = defineStore("dashboard", () => {
  function getAccess() {
    return ApiService.get("dashboard");
  }

  function getTotalIncomingToday() {
    return ApiService.get("dashboard/total-incoming-today");
  }

  function getLatestIncoming() {
    return ApiService.get("dashboard/latest-incoming");
  }

  function getMaterialDashboardListSummary(materialCategory: string) {
    const params = {
      category: materialCategory,
    };

    return ApiService.query(`dashboard/material-dashboard-list`, { params });
  }

  function getFactoryMaterial(factory: string, materialCategory: string) {
    const params = {
      factory,
      "material-category": materialCategory,
    };

    return ApiService.query(`dashboard/factory-material-list`, { params });
  }

  return {
    getAccess,
    getTotalIncomingToday,
    getLatestIncoming,
    getMaterialDashboardListSummary,
    getFactoryMaterial,
  };
});
