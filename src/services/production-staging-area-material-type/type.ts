import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface PsaMaterialTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface PsaMaterialTypeProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface PsaMaterialType {
  uuid: string;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Form type
export interface PsaMaterialTypeForm {
  name: string;
}
