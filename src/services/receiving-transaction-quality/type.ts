import type { User } from "@/services/user/type";
import type { ReceivingTransactionQualitySpecification } from "@/services/receiving-transaction-quality-specification/type";
import type { ReceivingTransactionQualityLot } from "@/services/receiving-transaction-quality-lot/type";
import type { ReceivingFile } from "@/services/receiving-file/type";
import type { Material } from "@/services/material/type";

export interface ReceivingTransactionQuality {
  uuid?: string;
  is_approved?: boolean;
  created_at?: string;
  created_by?: string;
  is_rejected?: boolean;
  approved_at?: string;
  approved_by?: string | User;
  rejected_at?: string;
  rejected_by?: string | User;
  expired_date?: string;
  specifications?: string | ReceivingTransactionQualitySpecification[];
  lots?: QualityForm[];
  is_locked?: boolean;
  selected_sample?: string;
  quality_lots?: string | ReceivingTransactionQualityLot[];
  continue_on_receiving_signature?: string;
  qc_attachment?: ReceivingFile[];
  qc_signature?: ReceivingFile;
  final_result?: QualityFinalResult[];
  is_need_scan_pallet?: boolean;
}

export interface QualityForm {
  lot?: string;
  is_used?: boolean;
  sample?: string;
  samples?: QualitySampleForm[];
}

export interface QualitySampleForm {
  sample?: number;
  is_used?: boolean;
  is_can_remove?: boolean;
  specs?: QualitySpecForm[];
  is_show?: boolean;
  pallet_id?: string;
  sampling_quantity?: number;
  material?: Material;
  location?: string;
  pallet_number?: string;
  unit_quantity?: number;
}

export interface QualitySpecForm {
  material_specification?: string;
  spec_name?: string;
  spec_standard?: string;
  value?: string;
  operation?: string;
  status?: string;
  is_can_input?: boolean;
  is_mandatory?: boolean;
  status_label?: string;
  status_label_color?: string;
}

export interface SampleOption {
  value?: string;
  lot?: string;
  sample?: string;
}

export interface QualityFinalResult {
  lot?: string;
  specs?: QualityFinalResultSpec[];
}

export interface QualityFinalResultSpec {
  name?: string;
  value?: string;
  operation?: string;
}
