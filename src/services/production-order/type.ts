import type { ApiParams } from "@/services/ApiParamService";

export interface ProductionOrderParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface ProductionOrderProperties {
  uuid: string;
  order_number: string;
  year: number;
  month: number;
  week: number;
  batch: number;
  priority: number;
  factory: string;
  psa?: string;
  materials: ProductionOrderMaterial[];
}

export interface ProductionOrder {
  uuid?: string;
  order_number?: string;
  year?: number;
  month?: number;
  week?: number;
  priority?: number;
  batch?: number;
  factory?: string;
  materials?: ProductionOrderMaterial[];
  created_at?: string;
  updated_at?: string;
  material_order?: string | MaterialOrder;
  is_request_confirmed?: boolean;
  production_staging_area_id?: string;
}

export interface ProductionOrderMaterial {
  name?: string;
  quantity?: number;
  total_pallet?: number;
  total_bag?: number;
  need_pallet?: number;
  psa_qty?: number;
  psa_bag?: number;
  final_qty?: number;
  final_bag?: number;
  final_pallet?: number;
  raw_material_number?: string;
  lot?: string;
  material_request_item_id?: number;
  specs?: ProductionOrderMaterialSpec[];
}

export interface ProductionOrderMaterialSpec {
  name?: string;
  value?: string;
  slug?: string;
}

export interface MaterialOrder {
  factory_name?: string;
  factory_code?: string;
}

export interface ProductionOrderMaterialForm {
  name?: string;
  quantity?: number;
  total_pallet?: number;
  total_bag?: number;
  need_pallet?: number;
  psa_qty?: number;
  psa_bag?: number;
  final_qty?: number;
  final_bag?: number;
  final_pallet?: number;
  raw_material_number?: string;
  lot?: string;
  material_request_item_id?: number;
}

export interface ProductionOrderForm {
  factory_name?: string;
  factory_code?: string;
  orders?: ProductionOrderFormOrder[];
}

export interface ProductionOrderFormOrder {
  order_number?: string;
  time_year?: number;
  time_month?: number;
  time_week?: number;
  priority?: number;
  batch?: number;
  materials?: ProductionOrderFormOrderMaterial[];
}

export interface ProductionOrderFormOrderMaterial {
  material_id?: string;
  rmid?: string;
  lot?: string;
  quantity?: number;
}

// List type
export interface ProductionOrderPsaInformation {
  uuid: string;
  name: string;
  factory: string;
  max_capacity: number;
  stocks: ProductionOrderPsaInformationStock[];
}

export interface ProductionOrderPsaInformationStock {
  name: string;
  availability: number;
  occupied: number;
}

export interface ProductionOrderRequestConfirmationForm {
  material: string;
  material_number: string;
  req_qty: number;
  remaining_qty: number;
  psa_qty: number;
  psa_qty_bag: number;
  final_req_qty: number;
  final_req_bag: number;
  final_req_pallet: number;
  pallet_needed: number;
}
