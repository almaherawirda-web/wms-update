import type { ApiParams } from "@/services/ApiParamService";

// datatables type
export interface RawMaterialParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface RawMaterialProperties {
  uuid: string;
  name: string;
  material_number: string;
  quantity: number;
  delivery_number: string;
  po_number: string;
  uom: string;
  status_label: string;
  status_color: string;
}
