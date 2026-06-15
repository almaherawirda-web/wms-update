import type { ApiParams } from "@/services/ApiParamService";
import type { User } from "@/services/user/type";
import type { ForkliftType } from "@/services/forklift-type/type";

// Datatables type
export interface ForkliftParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface ForkliftProperties {
  uuid: string;
  name: string;
  operator: string;
  shift: string;
  is_active: boolean;
  user: string | User;
  forklift_type?: string | ForkliftType;
}

// List type
export interface Forklift {
  uuid?: string;
  user?: string | User;
  name?: string;
  operator?: string;
  shift?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ForkliftJob {
  uuid?: string;
  forklift_id?: string;
  request_order_item_id?: string;
  start_job_date?: string;
  end_job_date?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  forklift?: string | Forklift;
}

export interface ForkliftMyJob {
  request_order_item_uuid?: string;
  forklift_job_uuid?: string;
  order_number?: string;
  origin?: string;
  destination?: string;
  item_source_type?: string;
  pallet_id?: string;
  pallet_number?: string;
  location?: string;
  start_job_date?: string;
  end_job_date?: string;
  material?: string;
  material_number?: string;
  is_last_item?: boolean;
}

export interface ForkliftFinishedGoodsTaskList {
  uuid?: string;
  order_number?: string;
  origin?: string;
  destination?: string;
  pallet_number?: string;
  pallet_id?: string;
  created_at?: string;
}

export interface ForkliftMyFinishedGoodsJob {
  uuid?: string;
  order_number?: string;
  origin?: string;
  destination?: string;
  forklift_job_uuid?: string;
  request_order_item_uuid?: string;
  item_source_type?: string;
  start_job_date?: string;
  end_job_date?: string | null;
  location?: string;
  coordinate?: string;
  pallet_number?: string;
  production_number?: string;
  factory?: string;
  sku_code?: string;
  is_last_item?: boolean;
}
