import type { Pallet } from "@/services/pallet/type";
import type { Warehouse } from "@/services/warehouse/type";

export interface ReceivingTransactionDistribution {
  storage?: string;
  warehouse?: string | Warehouse;
  quantity?: number;
  created_at?: string;
  updated_at?: string;
  location?: string;
  is_on_stock?: boolean;
  pallet_number?: string;
  pallet_id?: string;
  pallet?: Pallet;
  expired_date?: string;
  is_half_pallet?: boolean;
  unit_quantity?: number;
  lot?: string;
  use_pallet?: boolean;
}

export interface ReceivingTransactionDistributionForm {
  warehouse?: string | Warehouse;
  warehouse_uuid?: string;
  quantity?: number;
  lot?: string;
  bag?: number;
  location?: string;
  use_pallet?: boolean;
  is_half_pallet?: boolean;
  pallet_number?: string;
  is_on_stock?: boolean;
  pallet_id?: string;
  pallet?: Pallet;
  pallet_uuid?: string;
  expired_date?: string;
  unit_quantity?: number;
}
