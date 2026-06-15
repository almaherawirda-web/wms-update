import type { ApiParams } from "@/services/ApiParamService";
import type { Pallet } from "@/services/pallet/type";

// Datatables type
export interface FinishedGoodsParams {
  q?: string;
  order?: {};
  options?: ApiParams;
  filter_sku?: string;
  filter_cycle?: string;
  empty_location?: boolean;
}

export interface FinishedGoodsProperties {
  uuid: string;
  production_number: string;
  factory?: string;
  sku_code?: string;
  total_pallet?: number;
  total_carton?: number;
  total_pack?: number;
}

export interface FinishedGoodsPalletProperties {
  uuid: string;
  pallet_number?: string;
  location?: string;
  coordinate?: string;
  time_in?: string;
  time_out?: string;
  total_carton?: number;
  total_pack?: number;
  finished_goods?: FinishedGoodsProperties;
  status?: number;
  status_label?: string;
  status_color?: string;
  is_half_pallet?: boolean;
  pallet?: Pallet;
  dispatch_uuid: string;
  dispatch_number: string;
}

export interface FinishedGoodsCartonProperties {
  uuid: string;
  carton_number?: string;
  production_time?: string;
  expired_date?: string;
  quantity_pack?: number;
  layer?: number;
  is_dispatch_booking?: boolean;
  is_staging_area?: boolean;
  product_ids?: FinishedGoodsProductIdProperties[];
  dispatch_uuid: string;
  dispatch_number: string;
}

export interface FinishedGoodsProductIdProperties {
  uuid: string;
  product_id: string;
}

export interface FinishedGoodsWarehouseParams {
  q?: string;
  order?: {};
  options?: ApiParams;
  monitoring?: boolean;
}

// List type
export interface FinishedGoods {
  uuid?: string;
  production_number?: string;
  factory?: string;
  sku_code?: string;
  total_pallet?: number;
  total_carton?: number;
  total_pack?: number;
  pallets?: FinishedGoodsPallet[];
}

export interface FinishedGoodsPallet {
  uuid?: string;
  pallet_number?: string;
  location?: string;
  coordinate?: string;
  time_in?: string;
  time_out?: string;
  total_carton?: number;
  total_pack?: number;
  line?: string;
  cartons?: FinishedGoodsCartoon[];
  pallet?: Pallet;
}

export interface FinishedGoodsCartoon {
  carton_number?: string;
  production_time?: string;
  expired_date?: string;
  quantity_pack?: number;
  product_ids?: FinishedGoodsProductId[];
}

export interface FinishedGoodsProductId {
  product_id?: string;
}

// Form type
export interface FinishedGoodsForm {
  production_number?: string;
  sku?: string;
  factory?: string;
  error_msg?: string;
}

export interface FinishedGoodsPalletForm {
  production_number?: string;
  pallet_id?: string;
  location?: string;
  coordinate?: string;
  date_in?: string;
  time_in?: string;
  line?: string;
  error_msg?: string;
  cartons?: FinishedGoodsCartoonForm[];
  total_carton?: number;
  total_pack?: number;
  extend_factory?: string;
  extend_sku?: string;
}

export interface FinishedGoodsCartoonForm {
  pallet_id?: string;
  carton_id?: string;
  production_date?: string;
  production_time?: string;
  expired_date?: string;
  qty_pack?: number;
  error_msg?: string;
  product_ids?: FinishedGoodsProductId[];
}

export interface FinishedGoodsProductIdForm {
  uuid?: string;
  carton_id?: string;
  product_id?: string;
  error_msg?: string;
}

// Import type
export interface ExtractedImport {
  can_import?:
    | FinishedGoodsForm[]
    | FinishedGoodsPalletForm[]
    | FinishedGoodsCartoonForm[]
    | FinishedGoodsProductIdForm[];
  can_not_import?:
    | FinishedGoodsForm[]
    | FinishedGoodsPalletForm[]
    | FinishedGoodsCartoonForm[]
    | FinishedGoodsProductIdForm[];
  batch?: string;
}

// Isolation type
export interface IsolationPallet {
  uuid?: string;
  pallet_number?: string;
  location?: string;
  coordinate?: string;
  line?: string;
  time_in?: string;
  status?: number;
  status_label?: string;
  status_color?: string;
  cartons?: IsolationCarton[];
}

export interface IsolationCarton {
  uuid?: string;
  carton_number?: string;
  production_time?: string;
  expired_date?: string;
  quantity_pack?: number;
  product_ids?: IsolationProductId[];
}

export interface IsolationProductId {
  uuid?: string;
  product_id?: string;
  status?: number;
  remarks?: string;
  status_label?: string;
  status_color?: string;
}

export interface IsolationStatusForm {
  status?: string;
  remarks?: string;
}

// Warehouse
export interface FinishedGoodsWarehouse {
  uuid: string;
  name: string;
  location_map: string;
  factory_name: string;
  distributions: FinishedGoodsWarehouseDistribution[];
}

export interface FinishedGoodsWarehouseDistribution {
  location: string;
  pallet_color: string;
}
