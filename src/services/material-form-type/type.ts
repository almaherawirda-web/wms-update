import type { ApiParams } from "@/services/ApiParamService";

// Datatables
export interface MaterialFormTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface MaterialFormTypeProperties {
  uuid: string;
  name: string;
  code: string;
  is_active: boolean;
}

// List
export interface MaterialFormType {
  uuid: string;
  name: string;
  code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Form
export interface MaterialFormTypeForm {
  name: string;
  code: string;
}
