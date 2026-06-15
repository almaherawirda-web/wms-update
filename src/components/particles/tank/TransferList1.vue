<template>
  <table class="table table-bordered table-striped">
    <thead>
      <tr class="bg-light-primary">
        <th class="text-center">Batch</th>
        <th class="text-center">Tank</th>
        <th class="text-center">Start</th>
        <th class="text-center">End</th>
        <th class="text-center w-100px">Target</th>
        <th class="text-center w-100px">Actual</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="(item, index) in payloads" :key="index">
        <tr>
          <td>{{ item.batch }}</td>
          <td class="text-center">{{ item.tank }}</td>
          <td class="text-center">
            {{ $dateFormat(item.start) }} {{ $timeFormat(item.start) }}
          </td>
          <td class="text-center">
            {{ $dateFormat(item.finish) }} {{ $timeFormat(item.finish) }}
          </td>
          <td class="text-end">{{ $numberFormat(item.target ?? 0) }} kg</td>
          <td class="text-end">{{ $numberFormat(item.actual ?? 0) }} kg</td>
        </tr>
      </template>

      <tr v-if="payloads.length < 1">
        <td colspan="6">No data found.</td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReportFreshMilkTransfer } from "@/services/report/fresh-milk/type";

export default defineComponent({
  name: "particles-transfer-list-1",
  props: {
    payloads: {
      type: Object as () => ReportFreshMilkTransfer[],
      required: true,
    },
  },
});
</script>
