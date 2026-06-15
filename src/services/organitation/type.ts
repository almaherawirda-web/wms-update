import type { ApiParams } from "@/services/ApiParamService";


// Datatable type
export interface GroupParams {
  q: string;
  order?: {};
  options?: ApiParams;
  mode?: string;
}

export interface GroupProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface Group {
  uuid?: string;
  name: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface GroupForm {
  name: string;
}

// Session Factory
export interface FactoryParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface FactoryProperties {
   uuid: string;
   name: string;
   contact_person: string;
   contact_number: string;
   is_active: boolean;
   company?: string | Company;
}

export interface Factory {
  uuid: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
  company?: string | Group;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface FactoryForm {
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
  company_id: string;
}

// Session Company
export interface CompanyParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface CompanyProperties {
  uuid: string;
  name: string;
  contact_number: string;
  contact_person: string;
  is_active: boolean;
  group?: string | Group;
}

export interface Company {
  uuid: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
  group?: string | Group;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface CompanyForm {
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  contact_number: string;
  contact_person: string;
  contact_email: string;
  group_id: string;
}
