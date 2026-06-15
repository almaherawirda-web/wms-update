import type { ApiParams } from "@/services/ApiParamService";
import type { MaterialSpecification } from "@/services/material-specification/type";

export interface MaterialSpecificationDetailParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface MaterialSpecificationDetailProperties {
  uuid?: string;
  material_specification: string | MaterialSpecification;
  is_active?: boolean;
  name?: string;
  standard?: string;
  standard_value_min?: string;
  standard_value_max?: string;
  is_mandatory?: boolean;
  operation?: string;
  operation_symbol?: string;
}

export interface MaterialSpecificationDetail {
  uuid?: string;
  material_specification?: string | MaterialSpecification;
  is_active?: boolean;
  material_specification_id?: string;
  standard_value_min?: string;
  standard_value_max?: string;
  is_mandatory?: boolean;
  operation?: string;
  operation_symbol?: string;
}
