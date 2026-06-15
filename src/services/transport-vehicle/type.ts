import type { ApiParams } from "@/services/ApiParamService";
import type { CargoType } from "@/services/cargo-type/type";

// Datatables type
export interface TransportVehicleParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface TransportVehicleProperties {
  uuid: string;
  cargo_type: CargoType;
  name: string;
  capacity_weight_kg: number;
  is_active: boolean;
}

// List type
export interface TransportVehicle {
  uuid: string;
  cargo_type?: CargoType;
  name: string;
  description: string;
  capacity_weight_kg: number;
  capacity_volume_m3: number;
  axle_config: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Form type
export interface TransportVehicleForm {
  cargo_type_id: string;
  name: string;
  description: string;
  capacity_weight: number;
  capacity_volume: number;
  axle_config: string;
}
