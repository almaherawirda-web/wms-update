import type { ApiParams } from "@/services/ApiParamService";

export interface ReceivingFlowConfigParams {
  q: string;
  factory_uuid?: string;
  order?: {};
  options?: ApiParams;
}

export interface ReceivingFlowConfigProperties {
  uuid: string;
  name: string;
  is_active: boolean;
  factory: {
    uuid: string;
    name: string;
  };
}

export interface ReceivingFlowConfig {
  uuid?: string;
  name?: string;
  is_active?: boolean;
  factory?: {
    uuid: string;
    name: string;
  };
  steps?: ReceivingFlowStep[];
  created_at?: string;
  updated_at?: string;
}

export interface ReceivingFlowStep {
  uuid?: string;
  step_type?: string;
  sequence?: number;
  label?: string;
  role?: {
    uuid: string;
    name: string;
  };
}

export interface ReceivingFlowConfigForm {
  factory_uuid?: string;
  name?: string;
}

export interface ReceivingFlowStepForm {
  step_type?: string;
  role_uuid?: string;
  sequence?: number;
  label?: string;
}

export interface StepType {
  type: string;
  label: string;
}
