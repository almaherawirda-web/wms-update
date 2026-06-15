<template>
  <div class="row">
    <div class="col-12 col-md-8">
      <div class="card">
        <div class="card-body p-9">
          <h1>
            # {{ payloads.dispatch_number }}
            <span
              class="badge fs-3 ms-3"
              :class="`badge-light-${payloads.status_color}`"
            >
              {{ payloads.status_label }}
            </span>
          </h1>
          <table class="table table-bordered mt-5">
            <tbody>
              <tr>
                <td class="fs-4 w-200px">Dispatch Number</td>
                <td class="fw-bolder fs-4">
                  {{ payloads.dispatch_number ?? "-" }}
                </td>
              </tr>

              <tr>
                <td class="fs-4 w-200px">DO Number</td>
                <td class="fw-bolder fs-4">
                  {{ payloads.delivery_order_number ?? "-" }}
                </td>
              </tr>

              <tr>
                <td class="fs-4">SKU</td>
                <td class="fw-bolder fs-4">
                  <template
                    v-if="payloads.materials && payloads.materials.length > 0"
                  >
                    <ul>
                      <li
                        v-for="(material, index) in payloads.materials"
                        :key="index"
                      >
                        <small class="badge badge-secondary fs-6">
                          {{ material.sku_code }}
                        </small>
                        <small class="badge badge-light-primary fs-6 ms-1">
                          {{ $numberFormat(material.amount ?? 0) }}
                          {{ payloads.request_type }}
                        </small>
                      </li>
                    </ul>
                  </template>
                  <template v-else>
                    <span>No lot found.</span>
                  </template>
                </td>
              </tr>

              <tr>
                <td class="fs-4 w-200px">Truck</td>
                <td class="fw-bolder fs-4">
                  {{ payloads.truck ?? "-" }}
                </td>
              </tr>

              <tr>
                <td class="fs-4 w-200px">Truck Number</td>
                <td class="fw-bolder fs-4">
                  {{ payloads.truck_number ?? "-" }}
                </td>
              </tr>

              <tr>
                <td class="fs-4 w-200px">Delivery Date</td>
                <td class="fw-bolder fs-4">
                  {{ $dateFormat(payloads.delivery_date) }}
                </td>
              </tr>

              <tr>
                <td class="fs-4 w-200px">Arrival Time</td>
                <td class="fw-bolder fs-4">
                  {{ $dateFormat(payloads.arrival_time) }}
                  {{ $timeFormat(payloads.arrival_time) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="col-12 col-md-4 mt-5 mt-md-0">
      <div class="row">
        <div class="col-12 mb-5">
          <div class="card">
            <div class="card-body">
              <div class="d-flex flex-column align-items-center">
                <QrCodeImage
                  :text="String(payloads.dispatch_number)"
                  img-width="w-200px"
                />

                <small>{{ payloads.dispatch_number }}</small>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12">
          <div class="card">
            <div class="card-body row">
              <div class="col-6">
                <span class="text-muted d-block">Operator:</span>
                <span class="text-black fw-bolder">{{
                  typeof payloads.utils === "object" && payloads.utils.user_name
                    ? payloads.utils.user_name
                    : ""
                }}</span>
              </div>
              <div class="col-6">
                <span class="text-muted d-block">Role:</span>
                <span class="text-black fw-bolder">{{
                  typeof payloads.utils === "object" && payloads.utils.role_name
                    ? payloads.utils.role_name
                    : ""
                }}</span>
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
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";

export default defineComponent({
  name: "dispatch-input-information",
  components: { QrCodeImage },
  props: {
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
  },
  setup() {
    return {};
  },
});
</script>
