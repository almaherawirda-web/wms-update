export interface WarehouseLayoutConfig {
  base: WarehouseLayoutConfigBase;
  pillars: WarehouseLayoutConfigPillar[];
  obstacles: WarehouseLayoutConfigObstacle[];
  architecture: WarehouseLayoutConfigRoom[];
  refresh_token?: string | number;
}

export interface WarehouseLayoutConfigBase {
  cols: number;
  rows: number;
  cell_size: number;
}

export interface WarehouseLayoutConfigPillar {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WarehouseLayoutConfigObstacle {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WarehouseLayoutConfigRoom {
  name: string;
  description?: string;
  x: number; // X Coordinate in the beginning
  y: number; // Y Coordinate in the beginning
  w: number; // Width in one square (cells)
  h: number; // Height in one square (cells)
  color: string; // Color/Fill
  borderColor?: string; // Border color
  type: "rack" | "floor" | "others";
  numberingMode: "legacy" | "sequential";
  labelPosition: "right" | "top" | "left" | "bottom";
  clickable?: boolean;
  urlLocation?: string;
  racks?: WarehouseLayoutConfigRack[];
  pillars?: WarehouseLayoutConfigPillar[];
}

export interface WarehouseLayoutConfigRack {
  zone: string; // Example: A, B, C
  xIndex: number; // X (Column)
  yIndex: number; // Y (Row)
  levels: number; // Z (Level)
  depths: number; // D (Deep)
  color: string;
  depthFrom?: "top" | "bottom";
  levelFrom?: "top" | "bottom";
  labelPosition?: "left" | "top" | "right" | "bottom";
}

export interface WarehouseLayoutLocationStatistics {
  id: number;
  name: string;
  full_pallet: number;
  half_pallet: number;
  qty: number;
}

export interface WarehouseLayoutRackStatistics {
  id: number;
  name: string;
  occupied: number;
  occupied2?: number;
  available: number;
  available2?: number;
  total: number;
  total2?: number;
}

export interface WarehouseLayoutMaterialStatistics {
  id: number;
  name: string;
  full_pallet: number;
  half_pallet: number;
  bag: number;
  qty: number;
}

export interface LocationStat {
  uuid: string;
  zone_key: string;
  name: string;
  total_slots: number;
  occupied_slots: number;
  available_slots: number;
}

export interface LevelSpec {
  zone_key: string;
  zone_name: string;
  level_uuid: string;
  level_number: number;
  level_name: string;
  height_cm: number | null;
  max_pallet_height_cm: number | null;
}

export interface MaterialZone {
  uuid: string;
  name: string;
  color: string;
  material_categories: Array<{
    uuid: string;
    name: string;
    color: string;
    positions: string[];
  }>;
}

export interface FloorZone {
  uuid: string;
  name: string;
  color: string;
}

export type RackOccupancy = Record<
  string,
  "Ready" | "Near Expired" | "Expired" | "Booked" | "Blocked"
>;
