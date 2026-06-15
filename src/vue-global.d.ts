// src/vue-global.d.ts
import {
  dateFormat,
  timeFormat,
  numberFormat,
  type locationFormat,
} from "@/utils/FormatHelper";
import { isDueDate, overdueDays } from "@/utils/TimeHelper";

declare module "@vue/runtime-core" {
  export interface ComponentCustomProperties {
    $dateFormat: typeof dateFormat;
    $timeFormat: typeof timeFormat;
    $numberFormat: typeof numberFormat;
    $locationFormat: typeof locationFormat;
    $isDueDate: typeof isDueDate;
    $overdueDays: typeof overdueDays;
  }
}
