<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Shipping Number</label>
        <div class="col-lg-8 d-flex align-items-center gap-3">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.delivery_number
          }}</span>
          <span v-if="payloads.status === 1" class="badge badge-warning"
            >Delivery</span
          >
          <span v-else-if="payloads.status === 2" class="badge badge-success"
            >Received</span
          >
          <span v-else-if="payloads.status === 3" class="badge badge-danger"
            >Cancelled</span
          >
          <span v-else-if="payloads.status === 4" class="badge badge-primary"
            >Adjusted</span
          >
          <span v-else-if="payloads.status === 5" class="badge badge-danger"
            >Rejected</span
          >
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Supplier</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            typeof payloads.supplier === "object" ? payloads.supplier.name : ""
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Truck ID</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.truck_number
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Truck Type</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.truck_type || "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Shipping Date</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $dateFormat(payloads.shipping_date)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Estimated Arrival Time</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $dateFormat(payloads.estimated_arrival_time)
          }}</span>
        </div>
      </div>

      <div class="row">
        <label class="col-lg-4 fw-semibold text-muted"
          >Actual Arrival Time</label
        >
        <div class="col-lg-8">
          <span
            v-if="payloads.actual_arrival_time"
            class="fw-bold fs-6 text-gray-900"
            >{{ $dateFormat(payloads.actual_arrival_time) }}</span
          >
          <span v-else class="text-warning fw-bolder"> Not yet arrived. </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type { IncomingTransaction } from "@/services/incoming-transaction/type";

export default defineComponent({
  name: "incoming-transaction-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: { type: Object as PropType<IncomingTransaction>, required: true },
  },
});
</script>
