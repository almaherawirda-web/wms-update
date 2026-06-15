<template>
  <div class="row">
    <div class="col-12 col-xl-7">
      <div :class="widgetClasses" class="card">
        <div class="card-body p-9">
          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted"
              >Dispatch Order</label
            >
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900">
                {{ payloads.dispatch_number ?? "-" }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted"
              >Source Factory</label
            >
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900">
                {{ payloads.source_factory ?? "-" }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted"
              >Destination Location</label
            >
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900">
                {{ payloads.destination_location ?? "-" }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted">Truck</label>
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900">
                {{ payloads.truck ?? "-" }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted">Truck Number</label>
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900">
                {{ payloads.truck_number ?? "-" }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted">Delivery Date</label>
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900">
                {{ $dateFormat(payloads.delivery_date) }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted">Request Type</label>
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900 text-capitalize">
                {{ payloads.request_type ?? "-" }}
              </span>
            </div>
          </div>

          <div class="row mb-7">
            <label class="col-lg-4 fw-semibold text-muted"
              >Amount To Dispatch</label
            >
            <div class="col-lg-8">
              <span class="fw-bold fs-6 text-gray-900 text-capitalize">
                {{ $numberFormat(payloads.total_amount_item ?? 0) }}
              </span>
            </div>
          </div>

          <table class="table table-bordered mb-7">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center w-50px">#</th>
                <th class="text-center">SKU</th>
                <th class="text-center">Request Quantity</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(material, index) in payloads.materials"
                :key="index"
              >
                <tr>
                  <td class="text-center">{{ index + 1 }}</td>
                  <td class="text-center">{{ material.sku_code }}</td>
                  <td>
                    <div
                      class="d-flex gap-1 justify-content-center align-items-center"
                    >
                      <span>{{ $numberFormat(material.amount ?? 0) }}</span>
                      <span class="text-muted"
                        >({{ payloads.request_type }})</span
                      >
                    </div>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="col-12 col-xl-5">
      <div :class="widgetClasses" class="card">
        <div
          v-if="payloads.timelines && payloads.timelines.length < 1"
          class="card-body p-9"
        >
          <span> No history found. </span>
        </div>
        <div v-else class="card-body px-9 pt-9 pb-0">
          <div class="timeline">
            <div
              v-for="(item, index) in payloads.timelines"
              :key="index"
              class="timeline-item"
            >
              <div class="timeline-line w-40px"></div>

              <div class="timeline-icon symbol symbol-circle symbol-30px">
                <div class="symbol-label bg-light">
                  <KTIcon
                    icon-name="geolocation"
                    icon-class="fs-2 text-primary"
                  />
                </div>
              </div>

              <div class="timeline-content mb-1">
                <div class="pe-3 mb-5">
                  <div class="d-flex gap-3">
                    <span class="fs-5 fw-bold">{{ item.status_label }}</span>
                    <span v-if="item.approved_at" class="badge badge-primary"
                      >Approved</span
                    >
                    <span v-else class="badge badge-secondary"
                      >On Progress</span
                    >
                  </div>
                  <div class="overflow-auto pb-5">
                    <div class="d-flex align-items-center mt-1 fs-6">
                      <div class="text-muted me-2 fs-7">
                        {{ $dateFormat(item.created_at) }}
                        {{ $timeFormat(item.created_at) }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { DispatchOrder } from "@/services/dispatch-order/type";

export default defineComponent({
  name: "dispatch-order-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
  },
});
</script>
