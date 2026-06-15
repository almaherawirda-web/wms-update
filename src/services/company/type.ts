import type { ApiParams } from "@/services/ApiParamService";
import type { Group } from "@/services/group/type";

export interface CompanyParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface CompanyProperties {
  uuid: string;
  name: string;
  contact_person: string;
  contact_number: string;
  is_active: boolean;
  group?: string | Group;
}

export interface Company {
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
  group?: string | Group;
  created_at?: string;
  updated_at?: string;
}
