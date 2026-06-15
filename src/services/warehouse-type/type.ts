import type { ApiParams } from "@/services/ApiParamService";

export interface WarehouseTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface WarehouseTypeProperties {
  uuid: string;
  name: string;
  description: string;
  is_active: boolean;
}

export interface WarehouseType {
  uuid?: string;
  name?: string;
  description?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
