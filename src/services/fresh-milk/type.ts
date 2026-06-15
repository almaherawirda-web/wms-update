import type { ApiParams } from "@/services/ApiParamService";

// datatables type
export interface FreshMilkParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface FreshMilkProperties {
  uuid: string;
  raw_material_number: string;
  quantity: number;
  delivery_number: string;
  po_number: string;
  warehouse: string;
  receiving_start: string;
  receiving_end: string;
  status_label: string;
  status_color: string;
  fat: number;
  protein: number;
}
