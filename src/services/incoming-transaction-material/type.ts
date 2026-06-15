import type { IncomingTransaction } from "@/services/incoming-transaction/type";
import type { PurchaseOrderMaterial } from "@/services/purchase-order-material/type";
import type { Material } from "@/services/material/type";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";

export interface IncomingTransactionMaterial {
  uuid?: string;
  incoming_transaction: string | IncomingTransaction;
  purchase_order_material: string | PurchaseOrderMaterial;
  receiving_transaction?: string | ReceivingTransaction;
  incoming_transaction_material_lot?: IncomingTransactionMaterialLot[];
  quantity?: number;
  lot_number: string;
  created_at?: string;
  updated_at?: string;
  material?: string | Material;
}

export interface IncomingTransactionMaterialLot {
  uuid?: string;
  lot?: string;
  quantity?: number;
  created_at?: string;
  updated_at?: string;
  expired_date?: string;
}
