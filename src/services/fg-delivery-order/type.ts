// List type
export interface FgDeliveryOrder {
  uuid?: string;
  order_number?: string;
  company?: string;
  sku?: string;
  qty_ctn?: number;
  qty_pack?: number;
  location?: string;
  date?: string;
}
