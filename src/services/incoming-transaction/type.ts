import type { ApiParams } from "@/services/ApiParamService";
import type { Supplier } from "@/services/supplier/type";
import type { IncomingTransactionMaterial } from "@/services/incoming-transaction-material/type";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";

export interface IncomingTransactionParams {
  q?: string;
  order?: {};
  options?: ApiParams;
  filter?: string;
  year?: string | number;
  month?: string | number;
  week?: string | number;
  supplier?: string;
  shipping_date?: string[] | Date[];
  estimation_arrival_time?: string[] | Date[];
}

export interface IncomingTransactionMonthlyProperties {
  week: string;
  year: string;
  records: IncomingTransaction[];
}

export interface IncomingTransactionProperties {
  uuid: string;
  delivery_number: string;
  truck_number: string;
  truck_type: string;
  shipping_date?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string;
  created_at: string;
  total_materials?: number;
  total_qty?: number;
  status?: number | string;
  supplier?: Supplier;
  incoming_transaction_materials?: IncomingTransactionMaterial[];
}

export interface IncomingTransaction {
  uuid?: string;
  delivery_number: string;
  truck_number: string;
  truck_type?: string;
  shipping_date?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string | undefined;
  created_at?: string;
  updated_at?: string;
  supplier?: string | Supplier;
  total_materials?: number;
  total_qty?: number;
  status?: number;
  incoming_transaction_materials?: IncomingTransactionMaterial[];
  receiving_transaction?: string | ReceivingTransaction;
  utils?: IncomingTransactionUtils;
}

export interface BulkDeliveryData {
  total?: number;
  total_left?: number;
  materials?: BulkPoMaterial[];
  deliveries?: BulkDeliveryMaterial[];
  form?: BulkForm[];
}

export interface BulkPoMaterial {
  material_name: string;
  qty: number;
  qty_left?: number;
  uom?: string;
}

export interface BulkDeliveryMaterial {
  material_name: string;
  qty: number;
}

export interface BulkForm {
  supplier_id: string;
  delivery_number: string;
  truck_number: string;
  truck_type: string;
  shipping_date: string;
  estimated_arrival_time: string;
  materials?: BulkFormMaterial[];
}

export interface BulkFormMaterial {
  purchase_order_material_id?: string;
  quantity?: number;
  ordered_qty?: number;
  lot_number?: string;
  material_name?: string;
  is_need_lots?: boolean;
  lots: BulkFormMaterialLot[];
  uom?: string;
}

export interface BulkFormMaterialLot {
  lot_number?: string;
  quantity?: number;
  expired_date?: string;
  is_pallet_type?: boolean;
  item_type_uom?: string;
  item_type_quantity?: number;
  max_total_height?: number;
}

export interface IncomingTransactionUtils {
  can_view_receiving?: boolean;
}

export interface MultipleForm {
  delivery_number: string;
  truck_number: string;
  truck_type: string;
  shipping_date: string;
  estimated_arrival_time: string;
  purchase_orders?: MultipleFormPo[];
}

export interface MultipleFormPo {
  purchase_order_id?: string;
  purchase_order_material_id?: string;
  loading?: boolean;
  materials?: MultipleFormMaterial[];
}

export interface MultipleFormMaterial {
  material_name?: string;
  quantity?: number;
  is_need_lots?: boolean;
  lots?: MultipleFormMaterialLot[];
}

export interface MultipleFormMaterial {
  purchase_order_id?: string;
  purchase_order_material_id?: string;
  quantity?: number;
  material_id?: string;
  material_name?: string;
  is_need_lots?: boolean;
  lots?: MultipleFormMaterialLot[];
}

export interface MultipleFormMaterialLot {
  lot_number?: string;
  quantity?: number;
}
