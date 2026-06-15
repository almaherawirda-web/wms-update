import type { ApiParams } from "@/services/ApiParamService";

export interface MaterialSpecificationParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface MaterialSpecificationProperties {
  uuid: string;
  name: string;
  operation: string;
  operation_symbol: string;
  value_min: string;
  value_max: string;
  unit: string;
  is_active: boolean;
}

export interface MaterialSpecification {
  uuid?: string;
  name?: string | undefined;
  operation?: string | undefined;
  operation_symbol?: string;
  form_type?: string | undefined;
  value_min?: number;
  value_max?: number;
  unit?: string | undefined;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}
