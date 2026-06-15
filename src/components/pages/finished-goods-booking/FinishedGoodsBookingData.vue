<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Production Number</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.production_number
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">SKU Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.sku_name ?? "-" }}</span
          >
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Rack Booked</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(payloads.rack_slot_booked ?? 0)
          }}</span>
        </div>
      </div>

      <div class="row">
        <label class="col-lg-4 fw-semibold text-muted">Time Booking</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ $dateFormat(payloads.date) }} {{ $timeFormat(payloads.date) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { FinishedGoodsBooking } from "@/services/finished-goods-booking/type";

export default defineComponent({
  name: "finished-goods-booking-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => FinishedGoodsBooking,
      required: true,
    },
  },
});
</script>
