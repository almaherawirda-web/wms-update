<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th class="text-center w-50px">No.</th>
            <th class="text-center">Rack Location</th>
            <th class="text-center">Warehouse</th>
            <th class="text-center">Status</th>
            <th class="text-center w-250px">Date Created</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in payloads.locations" :key="index">
            <tr>
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ item.location }}</td>
              <td class="text-center">{{ item.warehouse }}</td>
              <td class="text-center">
                <span v-if="item.is_used" class="badge badge-success"
                  >Used</span
                >
                <span v-else class="badge badge-secondary">Not Used</span>
              </td>
              <td class="text-center">
                {{ $dateFormat(item.created_at) }}
                {{ $timeFormat(item.created_at) }}
              </td>
            </tr>
          </template>
          <tr v-if="payloads.locations && payloads.locations.length === 0">
            <td colspan="4">No data.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { FinishedGoodsBooking } from "@/services/finished-goods-booking/type";

export default defineComponent({
  name: "finished-goods-booking-location",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => FinishedGoodsBooking,
      required: true,
    },
  },
});
</script>
