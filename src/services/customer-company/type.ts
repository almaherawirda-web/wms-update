import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface CustomerCompanyParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface CustomerCompanyProperties {
  uuid: string;
  name: string;
  contact_person: string;
  contact_number: string;
  is_active: boolean;
}

// List type
export interface CustomerCompany {
  uuid?: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface CustomerCompanyForm {
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
}
