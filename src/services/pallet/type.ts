import type { ApiParams } from "@/services/ApiParamService";
import type { Warehouse } from "@/services/warehouse/type";
import type { PalletCategory } from "@/services/pallet-category/type";
import type { Material } from "@/services/material/type";

export interface PalletParams {
  q: string;
  order?: {};
  options?: ApiParams;
  type?: string;
}

export interface PalletProperties {
  uuid: string;
  name: string;
  is_half_pallet: boolean;
  quantity: number;
  bag: number;
  raw_material_number: string;
  raw_material_lot: string;
  pallet_number: string;
  is_active: boolean;
  pallet_category: string;
  location: string;
  location_source: string;
  location_warehouse: string;
  location_psa: string;
  material: string;
  unit_quantity: number;
  expired_date: string;
  factory: string;
}

export interface Pallet {
  uuid?: string;
  name?: string;
  color?: string;
  width?: string;
  length?: string;
  notes?: string;
  is_good_condition?: boolean;
  is_active?: boolean;
  warehouse?: string | Warehouse;
  created_at?: string;
  updated_at?: string;
  pallet_category?: string | PalletCategory;
  raw_material_number?: string;
  raw_material_lot?: string;
  pallet_number?: string;
  location?: string;
  quantity?: number;
  unit_quantity?: number;
  sampling_quantity?: number;
  bag?: number;
  factory?: string;
  material?: Material;
  receiving?: PalletReceiving;
}

export interface PalletMappingList {
  pallet_number?: string;
  location?: string;
  material_number?: string;
  material?: string;
}

export interface SelectedPalletSlot {
  pallet_number?: string;
  location?: string;
  quantity?: string;
  bag?: string;
  unit_quantity?: number;
  expired_date?: string;
  expired_at?: string;
  material_number?: string;
  material?: string;
  uom?: string;
  location_map?: string;
  purchase_order?: PalletInfoPurchaseOrder;
  incoming_transaction?: PalletInfoIncomingTransaction;
}

export interface PalletInfoPurchaseOrder {
  number?: string;
  po_created_date?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string;
  lead_time?: number;
}

export interface PalletInfoIncomingTransaction {
  delivery_number?: string;
  truck_number?: string;
  truck_type?: string;
  shipping_date?: string;
  estimated_arrival_time?: string;
  actual_arrival_time?: string;
  quantity?: string;
  lots?: PalletInfoIncomingTransactionLot[];
}

export interface PalletInfoIncomingTransactionLot {
  lot?: string;
  quantity?: string;
}

export interface MaterialPalletList {
  pallet_number?: string;
  location?: string;
  lot?: string;
  is_half_pallet?: boolean;
  quantity?: string;
  bag?: number;
  material_number?: string;
  expired_at?: string;
  fat?: string;
  protein?: string;
  total_solid?: string;
  color?: string;
  warehouse_uuid?: string;
}

export interface ProteinPalletSorting {
  label?: string;
  min?: number;
  max?: number;
}

export interface PalletSummary {
  total_pallet?: number;
  full_pallet?: number;
  half_pallet?: number;
  material_list?: PalletSummaryMaterial[];
}

export interface PalletSummaryMaterial {
  uuid?: string;
  name?: string;
  full_pallet?: number;
  half_pallet?: number;
  total_pallet?: number;
  total_qty?: string;
  total_bag?: string;
  warehouse_full_pallet?: number;
  warehouse_half_pallet?: number;
  warehouse_total_pallet?: number;
  warehouse_total_qty?: string;
  warehouse_total_bag?: string;
  psa_full_pallet?: number;
  psa_half_pallet?: number;
  psa_total_pallet?: number;
  psa_total_qty?: string;
  psa_total_bag?: string;
  other_full_pallet?: number;
  other_half_pallet?: number;
  other_total_pallet?: number;
  other_total_qty?: string;
  other_total_bag?: string;
}

export interface PalletMaterial {
  material?: string;
  total_qty?: string;
  total_bag?: string;
  total_pallet?: number;
  full_pallet?: number;
  half_pallet?: number;
  warehouse_full_pallet?: number;
  warehouse_half_pallet?: number;
  warehouse_total_pallet?: number;
  warehouse_total_qty?: string;
  warehouse_total_bag?: string;
  psa_full_pallet?: number;
  psa_half_pallet?: number;
  psa_total_pallet?: number;
  psa_total_qty?: string;
  psa_total_bag?: string;
  other_full_pallet?: number;
  other_half_pallet?: number;
  other_total_pallet?: number;
  other_total_qty?: string;
  other_total_bag?: string;
  pallet_list?: PalletMaterialList[];
}

export interface PalletMaterialList {
  pallet_number?: string;
  location?: string;
  lot?: string;
  use_pallet?: boolean;
  is_half_pallet?: boolean;
  quantity?: string;
  bag?: number;
  material_number?: string;
  qc_status?: number | boolean;
  expired_at?: string;
  warehouse_name?: string;
  psa_name?: string;
  protein?: string;
  fat?: string;
  total_solid?: string;
}

export interface PalletPsaMaterial {
  material?: string;
  full_pallet?: number;
  half_pallet?: number;
  total_pallet?: number;
  total_bag?: number;
  total_qty?: number;
  pallet_list?: PalletPsaMaterialList[];
}

export interface PalletPsaMaterialList {
  pallet_number?: string;
  location?: string;
  lot?: string;
  use_pallet?: boolean;
  is_half_pallet?: boolean;
  quantity?: string;
  bag?: number;
  material_number?: string;
  qc_status?: number | boolean;
  expired_at?: string;
  material_name?: string;
  protein?: string;
  fat?: string;
  total_solid?: string;
}

export interface AvailablePallet {
  location?: string;
  pallet_number?: string;
}

export interface PalletReceiving {
  is_on_stock?: boolean;
}
