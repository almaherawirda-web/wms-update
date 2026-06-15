export interface DashboardAccess {
  welcome_message: boolean;
  todo: boolean;
  statistic: boolean;
  latest_activity: boolean;
}

export interface DashboardIncomingToday {
  total: number;
}

export interface DashboardLatestIncoming {
  uuid: string;
  purchase_order: string;
  raw_material_number: string;
  status: string;
  status_color: string;
  material: string;
}

export interface DashboardMaterial {
  uuid: string;
  name: string;
  uom: string;
  uom_type?: string;
  quantity: number;
  unit_quantity?: number;
  full_pallet?: number;
  half_pallet?: number;
}

export interface DashboardFactory {
  uuid: string;
  name: string;
  materials?: DashboardMaterial[];
}

export interface MaterialDashboardList {
  materials: DashboardMaterial[];
  factories: DashboardFactory[];
}

export interface DashboardWarehouseMaterial {
  uuid: string;
  code: string;
  name: string;
  materials: DashboardMaterial[];
}
