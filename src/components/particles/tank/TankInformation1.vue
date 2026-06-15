<template>
  <table class="table table-row-dashed">
    <tbody>
      <tr>
        <td class="w-200px">Tank Number</td>
        <td>
          <div class="d-flex gap-2">
            <span>:</span>
            <span class="fw-bold">
              {{ payloads.tank_number ?? "-" }}
            </span>
          </div>
        </td>
      </tr>
      <tr>
        <td class="w-200px">Tank ID</td>
        <td>
          <div class="d-flex gap-2">
            <span>:</span>
            <span class="fw-bold">
              {{ payloads.tank_id ?? "-" }}
            </span>
          </div>
        </td>
      </tr>
      <tr>
        <td class="w-200px">First Receiving</td>
        <td>
          <div class="d-flex gap-2">
            <span>:</span>
            <span class="fw-bold">
              {{ $dateFormat(payloads.first_receiving) }}
              {{ $timeFormat(payloads.first_receiving) }}
            </span>
          </div>
        </td>
      </tr>
      <tr>
        <td class="w-200px">Last Receiving</td>
        <td>
          <div class="d-flex gap-2">
            <span>:</span>
            <span class="fw-bold">
              {{ $dateFormat(payloads.last_receiving) }}
              {{ $timeFormat(payloads.last_receiving) }}
            </span>
          </div>
        </td>
      </tr>
      <tr>
        <td class="w-200px">Expired Date</td>
        <td>
          <div class="d-flex gap-2">
            <span>:</span>
            <span class="fw-bold">
              {{ $dateFormat(payloads.expired_date) }}
            </span>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReportFreshMilkTankInformation } from "@/services/report/fresh-milk/type";

export default defineComponent({
  name: "particles-tank-information-1",
  props: {
    payloads: {
      type: Object as () => ReportFreshMilkTankInformation,
      required: true,
    },
  },
});
</script>
