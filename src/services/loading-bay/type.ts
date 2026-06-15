import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface LoadingBayParams {
  q: string;
  order?: {};
  options?: ApiParams;
  vehicle?: string;
  factory?: string;
}

export interface LoadingBayProperties {
  uuid: string;
  name: string;
  is_available: boolean;
  reference_dispatch_number: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  warehouse_name: string;
}

// List type
export interface LoadingBayCompany {
  uuid: string;
  name: string;
  is_available: boolean;
  reference_dispatch_number: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  warehouse_name: string;
}
