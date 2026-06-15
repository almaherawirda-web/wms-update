import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface LocationPositionParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface LocationPositionProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface LocationPosition {
  uuid: string;
  name: string;
  is_active: boolean;
}

// Form type
export interface LocationPositionForm {
  name: string;
}
