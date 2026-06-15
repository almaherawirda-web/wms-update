import type { ApiParams } from "@/services/ApiParamService";
import type { Material } from "@/services/material/type";

// Datatables type
export interface CustomerDeliveryOrderParams {
  q: string;
  order?: {};
  options?: ApiParams;
  filter?: string;
  week?: string | number;
  month?: string | number;
}

export interface CustomerDeliveryOrderProperties {
  uuid: string;
  order_number: string;
  company: string;
  time_request: string;
  due_date: string;
  status_color: string;
  status_label: string;
  week: number;
  request_type: string;
  quantity_request: number;
  items: CustomerDeliveryOrderItemProperties[];
}

export interface CustomerDeliveryOrderItemProperties {
  sku_code: string;
  quantity_request: number;
}

export interface CustomerDeliveryOrderCartonProperties {
  uuid: string;
  carton_number: string;
  production_time: string;
  expired_date: string;
  layer: number;
  pallet_number: string;
  is_staging_area: boolean;
  dispatch_number: string;
}

// List type
export interface CustomerDeliveryOrder {
  uuid: string;
  order_number: string;
  company: string;
  sku: string;
  qty_ctn: number;
  qty_pack: number;
  location: string;
  time_request: string;
  due_date: string;
  status_color: string;
  status_label: string;
  request_type: string;
  quantity_request: number;
  items?: CustomerDeliveryOrderItem[];
  material?: Material;
}

export interface CustomerDeliveryOrderItem {
  uuid: string;
  location: string;
  quantity_request: number;
  materials?: CustomerDeliveryOrderItemMaterial[];
}

export interface CustomerDeliveryOrderItemMaterial {
  uuid: string;
  sku_code: string;
  quantity_request: number;
}

export interface CustomerDeliveryOrderItemAssignment {
  uuid: string;
  location: string;
  sku_code: string;
  quantity_request: number;
  factory: string;
}

export interface CustomerDeliveryOrderAddOption {
  uuid: string;
  location: string;
  quantity_request: number;
  created_at: string;
  factories?: CustomerDeliveryOrderAddOptionFactory[];
}

export interface CustomerDeliveryOrderAddOptionFactory {
  uuid: string;
  location: string;
  sku_code: string;
  quantity_request: number;
  arranged_request: number;
  factory_uuid: string;
  factory: string;
}

// Form type
export interface CustomerDeliveryOrderForm {
  company: string;
  request_type: string;
  request_date: string;
  items: CustomerDeliveryOrderFormItem[];
}

export interface CustomerDeliveryOrderFormItem {
  location: string;
  quantity_request: number;
  materials: CustomerDeliveryOrderFormItemMaterial[];
}

export interface CustomerDeliveryOrderFormItemMaterial {
  sku: string;
  quantity_request: number;
}

export interface CustomerDeliveryOrderItemAssignmentForm {
  factory: string;
  quantity_request: number;
}
