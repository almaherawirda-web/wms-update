import type { ApiParams } from "@/services/ApiParamService";
import type { ProductionStagingArea } from "@/services/production-staging-area/type";

export interface DeliveryOrderParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface DeliveryOrderProperties {
  uuid: string;
  production_staging_area_id?: string | ProductionStagingArea;
  production_order_number: string;
  is_complete: boolean;
  delivery_order_items?: DeliveryOrderItem[];
}

export interface DeliveryOrder {
  uuid?: string;
  production_staging_area_id?: string | ProductionStagingArea;
  production_order_number?: string;
  is_complete?: boolean;
  created_at?: string;
  updated_at?: string;
  delivery_order_items?: DeliveryOrderItem[];
}

export interface DeliveryOrderItem {
  uuid?: string;
  raw_material_number?: string;
  pallet_number?: string;
  location?: string;
  is_delivered?: boolean;
  warehouse_id?: string;
  quantity?: number;
  bag?: number;
  protein?: number;
  fat?: number;
  total_solid?: number;
}

export interface DeliveryOrderList {
  uuid?: string;
  delivery_order_number?: string;
  production_order_number?: string;
  is_complete?: boolean;
  is_need_request_order?: boolean;
  destination?: string;
  factory?: string;
  items?: DeliveryOrderListItem[];
  forklift?: string;
  psa_uuid?: string;
  is_show_pallet_list?: boolean;
}

export interface DeliveryOrderListItem {
  uuid?: string;
  raw_material_number?: string;
  material?: string;
  pallet_number?: string;
  is_delivered?: boolean;
  source?: string;
}

export interface MaterialOption {
  name?: string;
  raw_material_number?: string;
}

export interface DeliveryOrderForm {
  production_staging_area_id?: string;
  production_order_number?: string;
  raw_material_number?: string;
  items?: DeliveryOrderItemForm[];
}

export interface DeliveryOrderItemForm {
  raw_material_number?: string;
  pallet_number?: string;
}

export interface PsaDeliveryOrderList {
  uuid?: string;
  production_order_number?: string;
  delivery_order_number?: string;
  is_complete?: boolean;
  psa?: string;
  factory?: string;
  items?: PsaDeliveryItem[];
}

export interface PsaDeliveryItem {
  uuid?: string;
  raw_material_number?: string;
  pallet_number?: string;
  is_delivered?: boolean;
  source?: string;
  delivery_order_status?: number;
}

export interface DeliveryOrderItemDetail {
  uuid?: string;
  raw_material_number?: string;
  pallet_number?: string;
  info?: DeliveryOrderItemInfo;
}

export interface DeliveryOrderItemInfo {
  production_order_number?: string;
  delivery_order_number?: string;
}
