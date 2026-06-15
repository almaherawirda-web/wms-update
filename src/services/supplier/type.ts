import type { ApiParams } from "@/services/ApiParamService";
import type { SupplierType } from "@/services/supplier-type/type";

export interface SupplierParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface SupplierProperties {
  uuid: string;
  name: string;
  contact_person: string;
  contact_number: string;
  is_active: boolean;
  supplier_type?: string | SupplierType;
}

export interface Supplier {
  uuid?: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  capital_currency: string;
  capital_value: number;
  worker: string;
  lead_time: string;
  business_scope: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
  is_active?: boolean;
  supplier_type_id?: string;
  supplier_type?: string | SupplierType;
  created_at?: string;
  updated_at?: string;
}
