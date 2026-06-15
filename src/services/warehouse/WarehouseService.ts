import type {
  Warehouse,
  WarehouseLoadingBayForm,
  WarehouseParams,
  WarehouseStagingAreaForm,
} from "@/services/warehouse/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useWarehouseStore = defineStore("warehouse", () => {
  // fetch data
  function fetchWarehouse(
    warehouseParams: WarehouseParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...warehouseParams,
      ...apiOptions,
    };

    return ApiService.query("warehouses", { params });
  }

  // fetch data
  function fetchWarehouseTank(
    warehouseParams: WarehouseParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...warehouseParams,
      ...apiOptions,
    };

    return ApiService.query("warehouses/tank", { params });
  }

  // fetch detail
  function detailWarehouse(uuid: string | undefined) {
    return ApiService.get("warehouses", uuid);
  }

  // add data
  function addWarehouse(params: Warehouse) {
    return ApiService.post("warehouses", params);
  }

  // update data
  function updateWarehouse(
    uuid: string | string[] | undefined,
    params: Warehouse
  ) {
    return ApiService.put(`warehouses/${uuid}`, params);
  }

  // update status
  function updateStatusWarehouse(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`warehouses/${uuid}`, params);
  }

  // update capacity
  function updateCapacityWarehouse(uuid: string, capacity: number) {
    const params = {
      capacity: capacity,
    };

    return ApiService.patch(`warehouses/${uuid}`, params);
  }

  // delete data
  function deleteWarehouse(uuid: string) {
    return ApiService.delete(`warehouses/${uuid}`);
  }

  // update rack setting
  function updateRackSetting(
    uuid: string | string[] | undefined,
    params: Warehouse
  ) {
    return ApiService.put(`warehouses/${uuid}/rack-setting`, params);
  }

  // get stock information
  function stockInformation(uuid: string | undefined) {
    return ApiService.get(`warehouses/${uuid}/stock-information`);
  }

  // get tank information
  function tankInformation(uuid: string | undefined) {
    return ApiService.get(`warehouses/${uuid}/tank-information`);
  }

  // get loading bay
  function fetchLoadingBay(uuid: string | undefined) {
    return ApiService.get(`warehouses/${uuid}/loading-bay`);
  }

  // add loading bay
  function addLoadingBay(
    uuid: string | undefined,
    params: WarehouseLoadingBayForm
  ) {
    return ApiService.post(`warehouses/${uuid}/loading-bay`, params);
  }

  // add loading bay vehicle
  function addLoadingBayVehicle(
    warehouseUuid: string,
    loadingBayUuid: string,
    vehicleUuid: string
  ) {
    const params = {
      vehicle: vehicleUuid,
    };

    return ApiService.post(
      `warehouses/${warehouseUuid}/loading-bay/${loadingBayUuid}/vehicle`,
      params
    );
  }

  // delete loading bay vehicle
  function deleteLoadingBayVehicle(
    warehouseUuid: string,
    loadingBayUuid: string,
    vehicleId: string
  ) {
    return ApiService.delete(
      `warehouses/${warehouseUuid}/loading-bay/${loadingBayUuid}/vehicle/${vehicleId}`
    );
  }

  // get staging area
  function fetchStagingArea(uuid: string | undefined) {
    return ApiService.get(`warehouses/${uuid}/staging-area`);
  }

  // add loading bay
  function addStagingArea(
    uuid: string | undefined,
    params: WarehouseStagingAreaForm
  ) {
    return ApiService.post(`warehouses/${uuid}/staging-area`, params);
  }

  function fetchStagingAreaItem(
    warehouseParams: WarehouseParams,
    options?: Options,
    warehouseUuid?: string,
    warehouseStagingAreaUuid?: string,
    isHistory?: boolean
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];
    const history = { history: isHistory };

    const params = {
      ...warehouseParams,
      ...apiOptions,
      ...history,
    };

    return ApiService.query(
      `warehouses/${warehouseUuid}/staging-area/${warehouseStagingAreaUuid}/item`,
      { params }
    );
  }

  // Layout Config
  function saveLayoutConfig(uuid: string, layoutConfig: object): Promise<any> {
    return ApiService.put(`warehouses/${uuid}/layout-config`, {
      layout_config: layoutConfig,
    });
  }

  function getLocationStats(uuid: string): Promise<any> {
    return ApiService.get(`warehouses/${uuid}/location-stats`);
  }

  function getLevelSpecs(uuid: string): Promise<any> {
    return ApiService.get(`warehouses/${uuid}/level-specs`);
  }

  function saveLevelSpecs(uuid: string, specs: object[]): Promise<any> {
    return ApiService.put(`warehouses/${uuid}/level-specs`, { specs });
  }

  function getMaterialZones(uuid: string): Promise<any> {
    return ApiService.get(`warehouses/${uuid}/material-zones`);
  }

  function getFloorZones(uuid: string): Promise<any> {
    return ApiService.get(`warehouses/${uuid}/special-zones`);
  }

  function assignMaterialZone(
    uuid: string,
    materialCategoryUuid: string,
    zoneKeys: string[]
  ): Promise<any> {
    return ApiService.post(`warehouses/${uuid}/material-zones`, {
      material_category_uuid: materialCategoryUuid,
      zone_keys: zoneKeys,
    });
  }

  function removeMaterialZone(
    uuid: string,
    zoneKey: string,
    materialCategoryUuid: string
  ): Promise<any> {
    return ApiService.patch(`warehouses/${uuid}/material-zones/${zoneKey}`, {
      material_category_uuid: materialCategoryUuid,
    });
  }

  return {
    fetchWarehouse,
    fetchWarehouseTank,
    detailWarehouse,
    addWarehouse,
    updateWarehouse,
    updateStatusWarehouse,
    updateCapacityWarehouse,
    deleteWarehouse,
    updateRackSetting,
    stockInformation,
    tankInformation,
    fetchLoadingBay,
    addLoadingBay,
    addLoadingBayVehicle,
    deleteLoadingBayVehicle,
    fetchStagingArea,
    addStagingArea,
    fetchStagingAreaItem,
    saveLayoutConfig,
    getLocationStats,
    getLevelSpecs,
    saveLevelSpecs,
    getMaterialZones,
    assignMaterialZone,
    removeMaterialZone,
    getFloorZones,
  };
});
