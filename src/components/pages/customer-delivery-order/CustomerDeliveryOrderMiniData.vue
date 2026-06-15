<template>
  <div class="border rounded border-dashed border-primary">
    <div class="p-5 row">
      <div class="col-12 col-md-5">
        <h3 class="mb-7">Delivery Order Information</h3>
        <div class="row mb-2">
          <label class="col-lg-4 fw-semibold text-muted">Order Number</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              payloads.order_number ?? "-"
            }}</span>
          </div>
        </div>

        <div class="row mb-2">
          <label class="col-lg-4 fw-semibold text-muted">Company</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              payloads.company ?? "-"
            }}</span>
          </div>
        </div>

        <div class="row mb-2">
          <label class="col-lg-4 fw-semibold text-muted">Request Type</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              payloads.request_type ?? "-"
            }}</span>
          </div>
        </div>

        <div v-if="payloads.quantity_request !== 0" class="row mb-2">
          <label class="col-lg-4 fw-semibold text-muted">Total Request</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              $numberFormat(payloads.quantity_request ?? 0)
            }}</span>
          </div>
        </div>

        <div class="row mb-2">
          <label class="col-lg-4 fw-semibold text-muted">Date</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">
              {{ $dateFormat(payloads.time_request) }}
            </span>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-7">
        <h3 class="mb-7">Quantity Request</h3>
        <template v-if="payloads.items">
          <table class="table table-bordered">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center w-50px">No.</th>
                <th class="text-center">Destination Location</th>
                <th class="text-center">Quantity Request</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(item, index) in payloads.items" :key="index">
                <tr>
                  <td class="text-center">{{ index + 1 }}</td>
                  <td class="text-center">{{ item.location ?? "-" }}</td>
                  <td class="text-center">
                    <div class="d-flex gap-1 justify-content-center">
                      <span>{{
                        $numberFormat(item.quantity_request ?? 0)
                      }}</span>
                      <small class="text-muted"
                        >({{ payloads.request_type }})</small
                      >
                    </div>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </template>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { CustomerDeliveryOrder } from "@/services/customer-delivery-order/type";

export default defineComponent({
  name: "customer-delivery-order-mini-data",
  props: {
    payloads: {
      type: Object as () => CustomerDeliveryOrder,
      required: true,
    },
  },
});
</script>
