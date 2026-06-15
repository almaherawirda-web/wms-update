import type { ApiParams } from "@/services/ApiParamService";

export interface WarehouseGradeParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface WarehouseGradeProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

export interface WarehouseGrade {
  uuid?: string;
  name?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
