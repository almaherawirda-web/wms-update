import type {
  ReceivingTransactionDistribution,
  ReceivingTransactionDistributionForm,
} from "@/services/receiving-transaction-distribution/type";
import type { User } from "@/services/user/type";
import type { ReceivingFile } from "@/services/receiving-file/type";

export interface ReceivingTransactionReceiving {
  uuid?: string;
  reception_station?: number;
  is_approved?: boolean;
  created_at?: string;
  updated_at?: string;
  expired_at?: string;
  start_receiving_date?: string;
  start_receiving_time?: string;
  end_receiving_date?: string;
  end_receiving_time?: string;
  distributions?: ReceivingTransactionDistribution[];
  approved_at?: string;
  approved_by?: string | User;
  warehouse_tank_number?: string;
  warehouse_tank_id?: string;
  utils?: string | ReceivingInputUtils;
  tank_warehouse?: boolean;
  receiving_attachment?: ReceivingFile[];
  receiving_signature?: ReceivingFile;
  expired_at_time?: string;
}

export interface ReceivingTransactionForm {
  reception_station?: number;
  expired_at?: string;
  expired_at_time?: string;
  start_receiving_date?: string;
  start_receiving_time?: string;
  end_receiving_date?: string;
  end_receiving_time?: string;
  tank_warehouse?: boolean;
  distributions?: ReceivingTransactionDistributionForm[];
}

export interface ReceivingInputUtils {
  show_bag_conversion?: boolean;
}

export interface ReceivingLotSummary {
  lot?: string;
  total?: number;
}
