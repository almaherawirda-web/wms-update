import type { ApiParams } from "@/services/ApiParamService";

// Datatables type
export interface ProductionNumberParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface ProductionNumberProperties {
  uuid: string;
  number: string;
}

// List type
export interface ProductionNumber {
  uuid: string;
  number: string;
}
