import type { PurchaseOrder } from "@/services/purchase-order/type";
import type {
  IncomingTransactionMaterial,
  IncomingTransactionMaterialLot,
} from "@/services/incoming-transaction-material/type";
import type { Pallet } from "@/services/pallet/type";
import type { Material } from "@/services/material/type";
import type { IncomingTransaction } from "@/services/incoming-transaction/type";
import type { User } from "@/services/user/type";
import type { ReceivingTransactionWeighbridge } from "@/services/receiving-transaction-weighbridge/type";
import type { ApiParams } from "@/services/ApiParamService";
import type { ReceivingFile } from "@/services/receiving-file/type";
import type { Factory } from "@/services/factory/type";
import type { Warehouse } from "@/services/warehouse/type";

export interface ReceivingTransactionParams {
  q?: string;
  order?: {};
  options?: ApiParams;
  factory?: string;
  material?: string;
  status?: string | number;
}

export interface ReceivingTransactionProperties {
  uuid: string;
  material_number: string;
  status: number;
  security_approved_at: string;
  security_approved_by: string;
  purchase_order: string | PurchaseOrder;
  incoming_transaction: string | IncomingTransaction;
  material: string | Material;
}

export interface ReceivingTransaction {
  uuid?: string;
  material_number?: string;
  status?: number;
  status_text?: string;
  purchase_order?: string | PurchaseOrder;
  incoming_transaction?: string | IncomingTransaction;
  incoming_transaction_material?: string | IncomingTransactionMaterial;
  pallet?: string | Pallet;
  material?: string | Material;
  qrcode?: string;
  security_approved_by?: string | User;
  security_approved_at?: string;
  receiving_transaction_weighbridge?: string | ReceivingTransactionWeighbridge;
  utils?: string | ReceivingUtils;
  incoming_transaction_material_lot?: IncomingTransactionMaterialLot[];
  warehouse_tank_number?: string;
  security_attachment?: ReceivingFile[];
  security_signature?: ReceivingFile;
  security_out_attachment?: ReceivingFile[];
  security_out_signature?: ReceivingFile;
  factory?: Factory;
  is_warehouse_tank?: boolean;
  warehouse?: Warehouse;
}

export interface ReceivingTruckList {
  uuid: string;
  material: string;
  material_number: string;
  status: number;
  delivery_number: string;
  truck_number: string;
  status_text: string;
  actual_arrival_time: string;
  is_over_day?: boolean;
}

export interface ReceivingUtils {
  user_name?: string;
  role_name?: string;
  can_print_qrcode?: boolean;
  can_add_attachment?: boolean;
  btn_add_attachment?: boolean;
  can_add_signature?: boolean;
  button_next?: ReceivingBtnNext[];
  security_form?: boolean;
  security_out_form?: boolean;
  weighbridge_form?: boolean;
  weighbridge_out_form?: boolean;
  qc_form?: boolean;
  receiving_form?: boolean;
  summary_gap?: SummaryGap;
}

export interface ReceivingBtnNext {
  label?: string;
  icon?: string;
  next_status?: string;
  confirm_text?: string;
  detail_text?: string;
}

export interface SummaryGap {
  weight_in?: string;
  weight_out?: string;
  reception_station?: string;
  gap_tolerance?: string;
}

// Datatables
export interface NewReceivingTransactionProperties {
  uuid: string;
  material_number: string;
  po_number: string;
  shipping_number: string;
  truck_number: string;
  shipping_date: string;
  arrival_time: string;
  material_name: string;
  status_color: string;
  status_text: string;
  factory_name: string;
}

// List type
export interface ReceivingTransactionRackLocation {
  uuid: string;
  name: string;
  code: string;
  location_map: string;
  distributions: ReceivingTransactionRackLocationItem[];
}

export interface ReceivingTransactionRackLocationItem {
  quantity: number;
  location: string;
  pallet_number: string;
  lot: string;
  is_half_pallet: boolean;
  expired_date: string;
  is_on_stock: boolean;
  pallet_color: string;
}
