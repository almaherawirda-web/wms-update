import type { ApiParams } from "@/services/ApiParamService";

export interface SupplierTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface SupplierTypeProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

export interface SupplierType {
  uuid?: string;
  name: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
