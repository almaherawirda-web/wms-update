import type { ApiParams } from "@/services/ApiParamService";
import type { LocationPosition } from "@/services/location-position/type";

// Datatables type
export interface LocationLevelParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface LocationLevelProperties {
  uuid: string;
  name: string;
  is_active: boolean;
}

// List type
export interface LocationLevel {
  uuid: string;
  name: string;
  is_active: boolean;
  position: LocationPosition[];
}

// Form type
export interface LocationLevelForm {
  name: string;
}
