import type { ApiParams } from "@/services/ApiParamService";

export interface TemperatureParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface TemperatureProperties {
  uuid: string;
  name: string;
  description: string;
  is_active: boolean;
}

export interface Temperature {
  uuid?: string;
  name: string;
  description?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
