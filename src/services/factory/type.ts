import type { ApiParams } from "@/services/ApiParamService";
import type { Company } from "@/services/company/type";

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
  uuid?: string;
  name?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  contact_number?: string;
  contact_person?: string;
  contact_email?: string;
  is_active?: boolean;
  company?: string | Company;
  created_at?: string;
  updated_at?: string;
  receiving_count_by?: string;
  gap_tolerance?: string;
}
