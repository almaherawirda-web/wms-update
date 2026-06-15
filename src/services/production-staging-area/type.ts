import type { ApiParams } from "@/services/ApiParamService";
import type { Factory } from "@/services/factory/type";

// Datatables type
export interface ProductionStagingAreaParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface ProductionStagingAreaProperties {
  uuid: string;
  code: string;
  name: string;
  max_pallet_capacity: number;
  factory: string | Factory;
  is_active: boolean;
}

// List type
export interface ProductionStagingArea {
  uuid?: string;
  code?: string;
  name?: string;
  max_pallet_capacity?: number;
  factory?: string | Factory;
  production_area?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  gcs_factory_name?: string;
  gcs_production_area_name?: string;
}

export interface ProductionStagingAreaMaterialSetting {
  material_type_uuid: string;
  material_type_name: string;
  availability: number;
  is_on_edit?: boolean;
}

// Form type
export interface ProductionStagingAreaMaterialSettingForm {
  material_type: string;
  availability: number;
}
