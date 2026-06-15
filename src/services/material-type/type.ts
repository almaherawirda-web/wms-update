import type { ApiParams } from "@/services/ApiParamService";

// Datatables
export interface MaterialTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface MaterialTypeProperties {
  uuid: string;
  name: string;
  code: string;
  used_in: string;
  used_in_label: string;
  is_active: boolean;
}

// List
export interface MaterialType {
  uuid: string;
  name: string;
  used_in: string;
  used_in_label: string;
  code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Form
export interface MaterialTypeForm {
  name: string;
  code: string;
  used_in: string;
}
