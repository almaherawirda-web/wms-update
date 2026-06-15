import type { ApiParams } from "@/services/ApiParamService";

export interface GroupParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface GroupProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

export interface Group {
  uuid?: string;
  name: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
