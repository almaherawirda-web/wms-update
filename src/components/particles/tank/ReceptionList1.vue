<template>
  <table class="table table-row-dashed">
    <thead>
      <tr class="fw-bolder">
        <th>RM Number</th>
        <th class="text-center w-250px">Date Time</th>
        <th class="text-center w-100px">Protein</th>
        <th class="text-center w-100px">Fat</th>
        <th class="text-center w-100px">Total Solid</th>
        <th class="text-center w-100px">Quantity</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="(item, index) in payloads" :key="index">
        <tr>
          <td>{{ item.number }}</td>
          <td class="text-center">
            {{ $dateFormat(item.date) }} {{ $timeFormat(item.date) }}
          </td>
          <td class="text-center">{{ $numberFormat(item.protein ?? 0) }} %</td>
          <td class="text-center">
            {{ $numberFormat(item.fat ?? 0) }}
          </td>
          <td class="text-center">
            {{ $numberFormat(item.total_solid ?? 0) }} %
          </td>
          <td class="text-end">{{ $numberFormat(item.quantity ?? 0) }} kg</td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReportFreshMilkReception } from "@/services/report/fresh-milk/type";

export default defineComponent({
  name: "particles-reception-list-1",
  props: {
    payloads: {
      type: Object as () => ReportFreshMilkReception[],
      required: true,
    },
  },
});
</script>
