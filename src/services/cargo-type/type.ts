import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface CargoTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface CargoTypeProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface CargoType {
  uuid?: string;
  name: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface CargoTypeForm {
  name: string;
}
