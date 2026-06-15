import type { ApiParams } from "@/services/ApiParamService";
import type { PurchaseOrder } from "@/services/purchase-order/type";
import type { Material } from "@/services/material/type";
import type { Uom } from "@/services/uom/type";
import type { IncomingTransactionMaterial } from "@/services/incoming-transaction-material/type";

export interface PurchaseOrderMaterialParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface PurchaseOrderMaterialProperties {
  uuid: string;
  purchase_order?: string | PurchaseOrder;
  material?: string | Material;
  uom?: string | Uom;
  quantity: number;
}

export interface PurchaseOrderMaterial {
  uuid?: string;
  purchase_order?: string | PurchaseOrder;
  material?: string | Material;
  uom?: string | Uom;
  quantity?: number;
  incoming_transaction_materials?: string | IncomingTransactionMaterial[];
}

export interface PurchaseOrderMaterialDeliverySummary {
  material_name?: string;
  info?: PurchaseOrderMaterialDeliveryInfo[];
}

export interface PurchaseOrderMaterialDeliveryInfo {
  quantity?: number;
  delivery_number?: string;
  delivery_uuid?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string;
  status?: number;
}
