import type { ApiParams } from "@/services/ApiParamService";
import type { LocationLevel } from "@/services/location-level/type";

// Datatables type
export interface LocationParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface LocationProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface Location {
  uuid: string;
  name: string;
  is_active: boolean;
  level: LocationLevel[];
}

// Form type
export interface LocationForm {
  name: string;
}
