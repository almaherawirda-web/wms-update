import type { ApiParams } from "@/services/ApiParamService";

// Datatable type
export interface FinishedGoodsSamplingParams {
  q: string;
  order?: {};
  options?: ApiParams;
}

export interface FinishedGoodsSamplingProperties {
  uuid: string;
  number?: string;
  remarks?: string;
  created_at?: string;
  created_by?: string;
}

// List type
export interface FinishedGoodsSampling {
  uuid?: string;
  number?: string;
  remarks?: string;
  signature?: string;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

// Form type
export interface FinishedGoodsSamplingForm {
  production_number?: string;
  random_id?: string;
  items?: FinishedGoodsSamplingItemForm[];
}

export interface FinishedGoodsSamplingItemForm {
  product_id?: string;
  status?: string;
  remarks?: string;
}

// Detail
export interface FinishedGoodsSamplingDetail {
  uuid?: string;
  sampling_number?: string;
  remarks?: string;
  created_by?: string;
  created_at?: string;
  items?: FinishedGoodsSamplingDetailItem[];
  attachments?: FinishedGoodsSamplingAttachment[];
  signature?: FinishedGoodsSamplingAttachment;
}

export interface FinishedGoodsSamplingDetailItem {
  uuid?: string;
  product_id?: string;
  remarks?: string;
  signature?: string;
  status?: string;
  status_label?: string;
  status_color?: string;
}

export interface FinishedGoodsSamplingAttachment {
  uuid?: string;
  file_url?: string;
  file_name?: string;
  remarks?: string;
}
