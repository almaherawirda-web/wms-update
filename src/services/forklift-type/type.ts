import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface ForkliftTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface ForkliftTypeProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface ForkliftType {
  uuid?: string;
  name?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface ForkliftTypeForm {
  uuid?: string;
  name?: string;
  is_active?: boolean;
}
