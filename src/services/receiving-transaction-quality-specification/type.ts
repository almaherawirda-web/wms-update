import type { MaterialSpecification } from "@/services/material-specification/type";

export interface ReceivingTransactionQualitySpecification {
  specification?: string | MaterialSpecification;
  value?: string;
  status?: string;
}
