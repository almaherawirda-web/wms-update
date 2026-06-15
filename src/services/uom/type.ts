import type { ApiParams } from "@/services/ApiParamService";

export interface UomParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface UomProperties {
  uuid: string;
  entity: string;
  base_unit_name: string;
  abbreviation: string;
  is_active: boolean;
}

export interface Uom {
  uuid?: string;
  entity: string;
  base_unit_name: string;
  abbreviation: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
