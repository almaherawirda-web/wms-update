import type { ApiParams } from "@/services/ApiParamService";

export interface ZoneTypeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface ZoneTypeProperties {
  uuid: string;
  code: string;
  name: string;
  description: string;
  is_active: boolean;
}

export interface ZoneType {
  uuid?: string;
  code: string;
  name: string;
  description: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
