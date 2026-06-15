import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface WarehouseReportFreshMilkParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface WarehouseReportFreshMilkProperties {
  uuid: string;
  warehouse_number: string;
  warehouse_id: string;
  factory: string;
  total_quantity: number;
  total_protein: number;
  total_fat: number;
  description: string;
  is_active: boolean;
  expired_date: string;
}
