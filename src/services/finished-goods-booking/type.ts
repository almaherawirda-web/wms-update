import type { ApiParams } from "@/services/ApiParamService";

// Datatable type
export interface FinishedGoodsBookingParams {
  q: string;
  order?: {};
  options?: ApiParams;
  mode?: string;
}

export interface FinishedGoodsBookingProperties {
  uuid: string;
  production_number: string;
  sku_name: string;
  rack_slot_booked: number;
  date: string;
  is_finish: boolean;
}

// List type
export interface FinishedGoodsBooking {
  uuid?: string;
  production_number: string;
  sku_name: string;
  rack_slot_booked: number;
  date: string;
  is_finish: boolean;
  created_at?: string;
  updated_at?: string;
  pallets?: FinishedGoodsBookingPallet[];
  locations?: FinishedGoodsBookingLocation[];
}

export interface FinishedGoodsBookingPallet {
  uuid: string;
  name: string;
  is_used: boolean;
  created_at: string;
}

export interface FinishedGoodsBookingLocation {
  uuid: string;
  location: string;
  warehouse: string;
  is_used: boolean;
  created_at: string;
}

// Form type
export interface FinishedGoodsBookingForm {
  production_number: string;
  sku_name: string;
  rack_slot_booked: number;
}
