import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface DispatchOrderParams {
  q: string;
  order?: {};
  options?: ApiParams;
  delivery?: string;
  filter?: string;
  week?: string | number;
  month?: string | number;
}

export interface DispatchOrderProperties {
  uuid: string;
  dispatch_number: string;
  truck_number: string;
  delivery_date: string;
  status_color: string;
  status_label: string;
  source_factory: string;
  destination_location: string;
  total_amount_item: number;
  request_type: string;
  items: DispatchOrderItemProperties[];
}

export interface DispatchOrderItemProperties {
  uuid: string;
  sku_code: string;
  amount: number;
}

export interface DispatchOrderCartonProperties {
  uuid: string;
  carton_number: string;
  production_time: string;
  expired_date: string;
  layer: number;
  pallet_number: string;
  is_staging_area: boolean;
  dispatched_by: string;
}

export interface DispatchOrderPalletProperties {
  uuid: string;
  pallet_number: string;
  location: string;
  line: string;
  pallet_id: string;
  dispatched_at: string;
  dispatched_by: string;
}

// List type
export interface DispatchOrder {
  uuid?: string;
  dispatch_number?: string;
  delivery_order_number?: string;
  truck?: string;
  truck_number?: string;
  delivery_date?: string;
  arrival_time?: string;
  status_color?: string;
  status_label?: string;
  source_factory?: string;
  request_type?: string;
  destination_location?: string;
  total_amount_item?: number;
  warehouse_uuid?: string;
  loading_bay_uuid?: string;
  weighbridge_in_value?: number;
  weighbridge_out_value?: number;
  weighbridge_in_approved_time?: string;
  weighbridge_out_approved_time?: string;
  security_state?: string;
  weighbridge_state?: string;
  materials?: DispatchOrderMaterial[];
  utils?: DispatchUtils;
  timelines?: DispatchTimelines[];
}

export interface DispatchOrderMaterial {
  uuid?: string;
  sku_code?: string;
  amount?: number;
}

export interface DispatchUtils {
  user_name?: string;
  role_name?: string;
  can_print_qrcode?: boolean;
  can_add_attachment?: boolean;
  btn_add_attachment?: boolean;
  can_add_signature?: boolean;
  security_state?: string;
  security_form?: boolean;
  security_form_edit?: boolean;
  security_out_form?: boolean;
  loading_form?: boolean;
  loading_form_edit?: boolean;
  weighbridge_state?: string;
  weighbridge_in_form?: boolean;
  weighbridge_in_form_edit?: boolean;
  weighbridge_out_form?: boolean;
  weighbridge_out_form_edit?: boolean;
  attachment_form: DispatchUtilAttachment[];
  signature_form: DispatchUtilSignature[];
}

export interface DispatchUtilAttachment {
  type: string;
  can_view: boolean;
  can_add: boolean;
}

export interface DispatchUtilSignature {
  type: string;
  can_view: boolean;
}

export interface DispatchTimelines {
  uuid?: string;
  status_color?: string;
  status_label?: string;
  created_at?: string;
  approved_at?: string;
}

export interface DispatchWarehouse {
  uuid: string;
  name: string;
  code: string;
  loading_bays: DispatchWarehouseLoadingBay[];
}

export interface DispatchWarehouseLoadingBay {
  uuid: string;
  name: string;
  queue: number;
}

export interface DispatchItemStock {
  uuid: string;
  name: string;
  slug: string;
  sku_name: string;
  stock: number;
}

// Form type
export interface DispatchOrderForm {
  location: string;
  factory: string;
  truck: string;
  truck_number: string;
  delivery_date: string;
  loading_bay: string;
  materials?: DispatchOrderFormMaterial[];
}

export interface DispatchOrderFormMaterial {
  sku: string;
  quantity_request: number;
  remaining?: number;
  available: number;
  amount: number;
}

export interface DispatchOrderSecurityForm {
  warehouse_uuid: string;
  warehouse_loading_bay_uuid: string;
}

export interface DispatchOrderWeighbridgeForm {
  weigh_in: number;
  weigh_out: number;
}
