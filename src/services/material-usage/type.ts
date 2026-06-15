// List type
export interface TippingMaterialUsage {
  rowid: string;
  material_id: string;
  material_name: string;
  material_unit_label: string;
  total_transfer_quantity: number;
  total_receive_quantity: number;
  total_hold_quantity: number;
  total_left_quantity: number;
  total_usage_quantity: number;
  total_usage_quantity_kg: number;
}

export interface PackagingMaterialUsage {
  material_id: string;
  material_name: string;
  material_unit_label: string;
  totalTransfer: number;
  totalReceive: number;
  totalHold: number;
  totalLeft: number;
  totalUsage: number;
}
