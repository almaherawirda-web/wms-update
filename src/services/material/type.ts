import type { ApiParams } from "@/services/ApiParamService";
import type { Uom } from "@/services/uom/type";
import type { MaterialCategory } from "@/services/material-category/type";
import type { PsaMaterialType } from "@/services/production-staging-area-material-type/type";

// Datatables type
export interface MaterialParams {
  q: string;
  order?: {};
  options?: ApiParams;
  category?: string;
  material_category?: string;
}

export interface MaterialProperties {
  uuid: string;
  name: string;
  type?: string;
  sku_name?: string;
  sku_code?: string;
  is_active: boolean;
  material_category?: string | MaterialCategory;
}

// List type
export interface Material {
  uuid?: string;
  type?: string;
  name?: string;
  sku_name?: string;
  sku_code?: string;
  bag_conversion_weight?: string;
  is_need_chiller?: boolean;
  is_need_weighbridge?: boolean;
  is_active?: boolean;
  material_category?: string | MaterialCategory;
  uom?: string | Uom;
  location_positions?: string[];
  positions?: string[];
  created_at?: string;
  updated_at?: string;
  material_id?: string;
  uom_id?: string;
  quantity?: number;
  warehouse_prefix_name?: string;
  on_pallet_type?: string;
  on_pallet_type_label?: string;
  full_pallet_qty?: number;
  one_item_weight?: number;
  one_item_type?: string;
  one_item_sub_qty?: number;
  one_item_sub_type?: string;
  psa_material_type?: string | PsaMaterialType;
}

export interface RawMaterialList {
  raw_material_id?: string;
  lot?: string;
  material?: string;
  expired_date?: string;
  available_stock?: number;
  spec_group?: string;
  spec_protein?: string;
  spec_fat?: string;
  spec_total_solid?: string;
}

export interface MaterialStockFactory {
  uuid: string;
  factory: string;
  material_qty: number;
  material_uom: string;
}

// Form type
