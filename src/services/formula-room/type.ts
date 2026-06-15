import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface FormulaRoomParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface FormulaRoomProperties {
  uuid: string;
  code: string;
  name: string;
  max_pallet_capacity: number;
  factory: string;
  is_active: boolean;
}

// List type
export interface FormulaRoom {
  uuid: string;
  code: string;
  name: string;
  max_pallet_capacity: number;
  factory: string;
  factory_label: string;
  production_area: string;
  production_area_label: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Form type
export interface FormulaRoomForm {
  code: string;
  name: string;
  max_pallet_capacity: number;
  factory: string;
  production_area: string;
}
