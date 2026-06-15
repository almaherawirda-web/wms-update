import type { ApiParams } from "@/services/ApiParamService";

export interface GcsFactoryParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface GcsProductionAreaParams {
  q: string;
  order?: {};
  options?: ApiParams;
  factory?: string;
}

export interface GcsFactoryProperties {
  uuid: string;
  name: string;
  unique_code: string;
}

export interface GcsProductionAreaProperties {
  uuid: string;
  name: string;
}

export interface GcsFactory {
  uuid: string;
  name: string;
  unique_code: string;
}

export interface GcsProductionArea {
  uuid: string;
  name: string;
}
