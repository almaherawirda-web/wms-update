import type { User } from "@/services/user/type";
import type { ReceivingFile } from "@/services/receiving-file/type";

export interface ReceivingTransactionWeighbridge {
  uuid?: string;
  weight_in?: number;
  date_in?: string;
  weight_out?: number;
  date_out?: string;
  is_approved?: boolean;
  created_at?: string;
  updated_at?: string;
  weight_in_approved_at?: string;
  weight_in_approved_by?: string | User;
  weight_out_approved_at?: string;
  weight_out_approved_by?: string | User;
  weight_in_attachment?: ReceivingFile[];
  weight_in_signature?: ReceivingFile;
  weight_out_attachment?: ReceivingFile[];
  weight_out_signature?: ReceivingFile;
}
