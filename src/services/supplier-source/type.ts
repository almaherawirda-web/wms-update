import type { ApiParams } from "@/services/ApiParamService";
import type { Supplier } from "@/services/supplier/type";

export interface SupplierSourceParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface SupplierSourceProperties {
  uuid?: string;
  name: string;
  is_active?: boolean;
  is_edited?: boolean;
}

export interface SupplierSource {
  uuid?: string;
  name: string;
  is_active?: boolean;
  supplier?: string | Supplier;
}
