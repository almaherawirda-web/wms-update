<template>
  <table class="table table-row-dashed">
    <thead>
      <tr class="fw-bolder">
        <th>Checked By</th>
        <th class="text-center w-100px">Protein</th>
        <th class="text-center w-100px">Fat</th>
        <th class="text-center w-100px">Total Solid</th>
        <th class="text-center w-100px">Quantity</th>
        <th class="text-center w-150px">Confirm</th>
      </tr>
    </thead>
    <tbody>
      <tr :class="payloads.system.is_confirmed ? 'bg-light-success' : ''">
        <td>System</td>
        <td class="text-center">
          {{ $numberFormat(payloads.system.protein) }} %
        </td>
        <td class="text-center">{{ $numberFormat(payloads.system.fat) }} %</td>
        <td class="text-center">
          {{ $numberFormat(payloads.system.total_solid) }} %
        </td>
        <td class="text-end">
          {{ $numberFormat(payloads.system.quantity) }} kg
        </td>
        <td class="text-center">
          <span v-if="payloads.system.is_confirmed" class="badge badge-success">
            Confirmed
          </span>
          <span v-else>-</span>
        </td>
      </tr>
      <tr :class="payloads.qc.is_confirmed ? 'bg-light-success' : ''">
        <td>QC</td>
        <td class="text-center">
          {{
            payloads.qc.protein
              ? $numberFormat(payloads.qc.protein) + " %"
              : "-"
          }}
        </td>
        <td class="text-center">
          {{ payloads.qc.fat ? $numberFormat(payloads.qc.fat) + " %" : "-" }}
        </td>
        <td class="text-center">
          {{
            payloads.qc.total_solid
              ? $numberFormat(payloads.qc.total_solid) + " %"
              : "-"
          }}
        </td>
        <td class="text-center">
          {{
            payloads.qc.quantity
              ? $numberFormat(payloads.qc.quantity) + " %"
              : "-"
          }}
        </td>
        <td class="text-center">
          <span v-if="payloads.qc.is_confirmed" class="badge badge-success">
            Confirmed
          </span>
          <span v-else>-</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReportFreshMilkFinalSpec } from "@/services/report/fresh-milk/type";

export default defineComponent({
  name: "particles-final-spec-1",
  props: {
    payloads: {
      type: Object as () => ReportFreshMilkFinalSpec,
      required: true,
    },
  },
});
</script>
