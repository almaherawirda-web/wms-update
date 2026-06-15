import type { ApiParams } from "@/services/ApiParamService";

export interface PalletCategoryParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface PalletCategoryProperties {
  uuid: string;
  name: string;
  code: string;
  is_active: boolean;
}

export interface PalletCategory {
  uuid?: string;
  name: string;
  code: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
