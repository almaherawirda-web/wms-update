import type { ApiParams } from "@/services/ApiParamService";

export interface SpecialLocationParams {
  q: string;
  options?: ApiParams;
}

export interface SpecialLocation {
  uuid?: string;
  name?: string;
  color?: string | null;
  created_at?: string;
  updated_at?: string;
}
