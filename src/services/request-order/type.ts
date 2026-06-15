import type { ReceivingTransactionDistribution } from "@/services/receiving-transaction-distribution/type";
import type { ForkliftJob } from "@/services/forklift/type";

export interface FirstRequestOrderForm {
  receiving_transaction_id?: string;
  order_number?: string;
  forklift?: string;
  order_type?: string;
  order_source?: string;
  origin?: string;
  destination?: string;
  start_order_date?: string;
  end_order_date?: string;
  approved_at?: string;
}

export interface FirstRequestOrder {
  uuid?: string;
  order_number?: string;
  order_type?: string;
  order_source?: string;
  order_source_id?: string;
  origin?: string;
  origin_id?: string;
  destination?: string;
  destination_id?: string;
  start_order_date?: string;
  end_order_date?: string;
  approved_at?: string;
  is_active?: boolean;
  request_order_items?: string | FirstRequestOrderItem[];
  created_at?: string;
}

export interface FirstRequestOrderItem {
  uuid?: string;
  request_order_id?: string;
  item_source?: string;
  item_source_id?: string;
  item_source_type?: string;
  is_active?: boolean;
  receiving_transaction_distribution?:
    | string
    | ReceivingTransactionDistribution;
  forklift_job?: string | ForkliftJob;
}

export interface DeliveryRequestOrderForm {
  delivery_order_id?: string;
  order_number?: string;
  forklift?: string;
  order_type?: string;
  order_source?: string;
  origin?: string;
  destination?: string;
  start_order_date?: string;
  end_order_date?: string;
  approved_at?: string;
}
