import type { ApiParams } from "@/services/ApiParamService";
import type { SupplierSource } from "@/services/supplier-source/type";
import type { PurchaseOrderMaterial } from "@/services/purchase-order-material/type";
import type { Supplier } from "@/services/supplier/type";
import type { Material } from "@/services/material/type";
import type { Company } from "@/services/company/type";

export interface PurchaseOrderParams {
  q?: string;
  order?: {};
  options?: ApiParams;
  filter?: string;
  month?: string | number;
  year?: string | number;
  week?: string | number;
  supplier?: string;
  date_created?: string[] | Date[];
  estimation_arrival_time?: string[] | Date[];
  empty_delivery?: boolean;
}

export interface PurchaseOrderMonthlyProperties {
  week: string;
  year: string;
  records: PurchaseOrder[];
}

export interface PurchaseOrderProperties {
  uuid: string;
  supplier_source?: string | SupplierSource;
  number: string;
  purchased_by?: string;
  total_materials?: number;
  total_qty?: number | undefined;
  is_approved?: boolean;
  is_active?: boolean;
  created_at?: string;
  po_created_date?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string;
  purchase_order_materials?: PurchaseOrderMaterial[] | undefined;
  status?: number;
}

export interface PurchaseOrder {
  uuid?: string;
  supplier?: string | Supplier;
  supplier_source?: string | SupplierSource;
  company_asset?: string | Company;
  number?: string;
  sub_number?: string;
  purchased_by?: string;
  purchase_order_materials?: PurchaseOrderMaterial[] | undefined;
  is_approved?: boolean;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  status?: number;
  materials?: Material[];
  total_qty?: number | undefined;
  po_created_date?: string | undefined;
  estimated_arrival_time?: string | undefined;
  actual_arrival_time?: string | undefined;
  lead_time?: string;
}

export interface PurchaseOrderDelivery {
  quantity: number;
  purchase_number: string;
  delivery_number: string;
  material_name: string;
  shipping_date?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string;
  truck_number?: string;
  status?: number;
  incoming_transaction_uuid?: string;
  supplier_name?: string;
  uom?: string;
}

export interface ExtractedImport {
  can_import?: PurchaseOrderExtractedImport[];
  can_not_import?: PurchaseOrderExtractedImport[];
}

export interface PurchaseOrderExtractedImport {
  po_number: string;
  sub_po_number: string;
  asset: string;
  company: string;
  source: string;
  material: string;
  material_category: string;
  uom: string;
  quantity: number;
  created_date: string;
  estimated_arrival: string;
  error_msg: string;
}

// Datatables
export interface NewPurchaseOrderProperties {
  uuid: string;
  number: string;
  sub_number: string;
  status: number;
  po_created_date: string;
  estimated_arrival_time: string;
  actual_arrival_time: string;
  supplier_source: string;
  supplier_name: string;
  total_qty: number;
  status_label: string;
  status_color: string;
  asset: string;
  purchase_order_materials?: NewPurchaseOrderMaterialProperties[];
}

export interface NewPurchaseOrderMaterialProperties {
  uuid: string;
  name: string;
  quantity: number;
  incoming_transactions: NewPurchaseOrderMaterialDeliveryProperties[];
}

export interface NewPurchaseOrderMaterialDeliveryProperties {
  uuid: string;
  delivery_number: string;
  estimated_arrival_time: string;
  actual_arrival_time: string;
  delivery_status_label: string;
  delivery_color: string;
}
