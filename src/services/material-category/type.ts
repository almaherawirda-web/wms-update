import type { ApiParams } from "@/services/ApiParamService";
import type { SummaryLocation } from "@/services/summary/type";

// Datatables type
export interface MaterialCategoryParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface MaterialCategoryProperties {
  uuid: string;
  name: string;
  code: string;
  color: string;
  is_active: boolean;
}

// List type
export interface MaterialCategory {
  uuid: string;
  name: string;
  code: string;
  color: string;
  is_active: boolean;
  locations?: SummaryLocation[];
  location_positions: string[];
  created_at: string;
  updated_at: string;
}

// Form type
export interface MaterialCategoryForm {
  name: string;
  code: string;
  color: string;
  location_positions: string[];
}
