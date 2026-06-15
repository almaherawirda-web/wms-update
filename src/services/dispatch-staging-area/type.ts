import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface DispatchStagingAreaParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface DispatchStagingAreaProperties {
  uuid: string;
  carton_number: string;
  production_time: string;
  expired_date: string;
  pallet_number: string;
  layer: number;
  dispatch_number: string;
}
