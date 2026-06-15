import type { ApiParams } from "@/services/ApiParamService";
import type { Factory } from "@/services/factory/type";
import type { WarehouseType } from "@/services/warehouse-type/type";
import type { WarehouseGrade } from "@/services/warehouse-grade/type";
import type { Uom } from "@/services/uom/type";
import type { ReceivingTransactionDistribution } from "@/services/receiving-transaction-distribution/type";
import type { FinishedGoodsPallet } from "@/services/finished-goods/type";

// Datatables type
export interface WarehouseParams {
  q: string;
  order?: {};
  options?: ApiParams;
  location?: string | boolean;
  tank?: string | boolean;
  pallet_location?: string | boolean;
  monitoring?: string | boolean;
  warehouse_type?: string;
  factory?: string;
}

export interface WarehouseProperties {
  uuid: string;
  code: string;
  name: string;
  factory: string | Factory;
  type: string | WarehouseType;
  is_active: boolean;
}

export interface WarehouseStagingAreaItemProperties {
  uuid: string;
  source_from: string;
  on_stock: boolean;
  is_active: boolean;
  moved_at: string;
  moved_by: string;
  pallet_id: string;
  pallet_number: string;
  pallet_location: string;
  pallet_coordinate: string;
  pallet_line: string;
  created_at: string;
  updated_at: string;
  dispatch_uuid: string;
  dispatch_number: string;
}

// List type
export interface Warehouse {
  uuid?: string;
  code?: string;
  name?: string;
  factory?: string | Factory;
  factory_id?: string;
  type?: string | WarehouseType;
  type_id?: string;
  grade?: string | WarehouseGrade;
  grade_id?: string;
  area?: string;
  location?: string;
  capacity?: string;
  capacity_uom?: string | Uom;
  contact_person?: string;
  contact_number?: string;
  is_use_pallet?: boolean;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  location_map?: string;
  layout_config?:
    | import("@/services/warehouse-layout-config/type").WarehouseLayoutConfig
    | null;
  receiving_transaction_distributions?:
    | string
    | ReceivingTransactionDistribution[];
  filled_location_map?: string;
  warehouse_tank_code?: string;
  stock_information?: WarehouseStockInformation;
  tools?: WarehouseTools;
}

export interface RackLocation {
  name?: string;
  material?: string;
  is_mix_area?: boolean;
  hallway?: {
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
  };
  slot?: {
    x?: number;
    y?: number;
    z?: number;
    d?: number;
  };
  is_selected?: boolean;
}

export interface SelectedRack {
  location?: string;
  row?: number;
  col?: number;
  stack?: number;
  deep?: number;
}

export interface RackBlock {
  loc?: string;
  row?: number;
  col?: number;
  stack?: number;
  deep?: number;
  color?: string;
}

export interface RackSummary {
  bank?: string;
  occupied?: number;
  availability?: number;
  total?: number;
}

export interface RackSummaryVolume {
  material?: string;
  full_pallet?: number;
  half_pallet?: number;
  bag?: number;
  quantity?: number;
}

export interface FloorSummaryVolume {
  location?: string;
  full_pallet?: number;
  half_pallet?: number;
  bag?: number;
  quantity?: number;
}

export interface WarehouseSimpleList {
  uuid?: string;
  name?: string;
  location_map?: string;
  factory_name?: string;
  is_use_pallet?: boolean;
  distributions?: WarehouseDistributionList[];
  stock_information?: WarehouseStockInformation;
  tank_information?: WarehouseTankInformation;
}

export interface WarehouseDistributionList {
  quantity?: string | number;
  bag?: string | number;
  location?: string;
  pallet_number?: string;
  lot?: string;
  use_pallet?: boolean;
  is_half_pallet?: boolean;
  is_on_stock?: boolean;
  pallet_color?: string;
}

export interface WarehouseStockInformation {
  materials?: WarehouseStockInformationMaterial[];
  total_material_info?: WarehouseStockInformationMaterialTotal;
  racks?: WarehouseStockInformationRack[];
  total_rack_info?: WarehouseStockInformationRackTotal;
  others?: WarehouseStockInformationOther;
  total_other_info?: WarehouseStockInformationOtherTotal;
}

export interface WarehouseStockInformationMaterial {
  material_id?: number;
  material_name?: string;
  material_total_stock?: string;
  material_total_bag?: string;
  material_total_full_pallet?: string;
  material_total_half_pallet?: string;
  total_unit_quantity?: number;
}

export interface WarehouseStockInformationMaterialTotal {
  full_pallet?: string;
  half_pallet?: string;
  bag?: string;
  quantity?: string;
  total_unit_quantity?: number;
}

export interface WarehouseStockInformationRack {
  rack_name?: string;
  rack_occupied?: string;
  rack_available?: string;
  rack_total?: string;
}

export interface WarehouseStockInformationRackTotal {
  occupied?: string;
  available?: string;
  total?: string;
}

export interface WarehouseStockInformationOther {
  floor?: WarehouseStockInformationOtherItem;
  formula_room?: WarehouseStockInformationOtherItem;
  chiller?: WarehouseStockInformationOtherItem;
  freezer?: WarehouseStockInformationOtherItem;
  other?: WarehouseStockInformationOtherItem;
}

export interface WarehouseStockInformationOtherItem {
  stock?: string | number | null;
  bag?: string | number | null;
  full_pallet?: string | number | null;
  half_pallet?: string | number | null;
}

export interface WarehouseStockInformationOtherTotal {
  full_pallet?: string;
  half_pallet?: string;
  bag?: string;
  quantity?: string;
}

export interface WarehouseTankInformation {
  name?: string;
  expired_date?: string;
  capacity?: number;
  filled?: number;
  filled_percentage?: number;
  status_label?: string;
  status_color?: string;
  specs?: WarehouseTankInformationSpec;
  materials?: WarehouseTankInformationMaterial[];
}

export interface WarehouseTankInformationSpec {
  fat?: string;
  protein?: string;
}

export interface WarehouseTankInformationMaterial {
  raw_material_number?: string;
  quantity?: number;
  receiving_date?: string;
  fat?: number;
  protein?: number;
}

export interface WarehouseTools {
  layout: boolean;
  finished_goods: boolean;
  history: boolean;
}

export interface WarehouseLoadingBay {
  uuid: string;
  name: string;
  is_available: boolean;
  reference_dispatch_number: string;
  transport_vehicles: WarehouseLoadingBayVehicle[];
  show_add_form?: boolean;
  selected_add_vehicle?: string;
}

export interface WarehouseLoadingBayVehicle {
  id: string;
  vehicle_name: string;
}

export interface WarehouseLoadingBayForm {
  name: string;
  vehicles: WarehouseLoadingBayFormVehicle[];
}

export interface WarehouseLoadingBayFormVehicle {
  transport_vehicle_id: string;
}

export interface WarehouseStagingArea {
  uuid: string;
  name: string;
  is_available: boolean;
  items: WarehouseStagingAreaItem[];
}

export interface WarehouseStagingAreaItem {
  uuid: string;
  source: string;
  status: string;
  moved_at: string;
  moved_by: string;
  date: string;
  on_stock: boolean;
  pallet: FinishedGoodsPallet;
}

export interface WarehouseStagingAreaForm {
  name: string;
}
