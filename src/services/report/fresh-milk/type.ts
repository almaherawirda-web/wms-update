export interface ReportFreshMilkTankInformation {
  tank_number: string;
  tank_id: string;
  first_receiving: string;
  last_receiving: string;
  expired_date: string;
}

export interface ReportFreshMilkReception {
  number: string;
  date: string;
  protein: number;
  fat: number;
  total_solid: number;
  quantity: number;
}

export interface ReportFreshMilkTransfer {
  batch: string;
  tank: string;
  start: string;
  finish: string;
  target: number;
  actual: number;
}

export interface ReportFreshMilkFinalSpec {
  system: ReportFreshMilkFinalSpecItem;
  qc: ReportFreshMilkFinalSpecItem;
}

export interface ReportFreshMilkFinalSpecItem {
  protein: number;
  fat: number;
  total_solid: number;
  quantity: number;
  is_confirmed: boolean;
}

export interface ReportFreshMilkReceptionFinalSpec {
  tank_information: ReportFreshMilkTankInformation;
  final_spec: ReportFreshMilkFinalSpec;
  receptions: ReportFreshMilkReception[];
  is_show_reception: boolean;
}
