export interface SummaryMaterialCategory {
  uuid: string;
  name: string;
  color: string;
  full_pallet: number;
  half_pallet: number;
  remaining: number;
  quantity: number;
  materials?: SummaryMaterial[];
  locations?: SummaryLocation[];
}

export interface SummaryMaterial {
  uuid: string;
  name: string;
  sku_code: string;
  full_pallet: number;
  half_pallet: number;
  remaining: number;
  quantity: number;
  locations?: SummaryMaterialLocation[];
}

export interface SummaryLocation {
  name: string;
  levels?: SummaryLocationLevel[];
}

export interface SummaryLocationLevel {
  name: string;
  positions: string[];
}

export interface SummaryMaterialLocation {
  floor: string;
  level: string;
  position: string;
  full_pallet: number;
  half_pallet: number;
  remaining: number;
  quantity: number;
}

export interface SummaryPallet {
  pallet_number: string;
  pallet_id: string;
  location: string;
  quantity: number;
  expired_date: string;
  is_half_pallet: boolean;
  lot: string;
  warehouse: string;
}
