<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Material</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            typeof payloads.material === "object" ? payloads.material.name : ""
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Quantity</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900"
            >{{
              $numberFormat(
                typeof payloads.incoming_transaction_material === "object" &&
                  payloads.incoming_transaction_material.quantity
                  ? payloads.incoming_transaction_material.quantity
                  : 0
              )
            }}
            {{
              typeof payloads.material === "object" &&
              typeof payloads.material.uom === "object"
                ? payloads.material.uom.abbreviation
                : ""
            }}</span
          >
        </div>
      </div>

      <template
        v-if="
          typeof payloads.incoming_transaction_material === 'object' &&
          typeof payloads.incoming_transaction_material
            .incoming_transaction_material_lot === 'object' &&
          payloads.incoming_transaction_material
            .incoming_transaction_material_lot.length > 0
        "
      >
        <div class="row mb-1">
          <label class="col-lg-4 fw-semibold text-muted">Lot Number</label>
          <div class="col-lg-8">
            <template
              v-if="
                typeof payloads.material === 'object' &&
                payloads.material.type &&
                payloads.material.type.toLowerCase() === 'liquid'
              "
            >
              -
            </template>
            <template v-else>
              <ul class="ps-3">
                <li
                  v-for="(lot, index) in payloads.incoming_transaction_material
                    .incoming_transaction_material_lot"
                  :key="index"
                  class="mb-2"
                >
                  <div>
                    <span class="badge badge-secondary">
                      {{ lot.lot }}
                    </span>
                    : {{ $numberFormat(lot.quantity ?? 0) }}
                    {{
                      typeof payloads.material === "object" &&
                      typeof payloads.material.uom === "object"
                        ? payloads.material.uom.abbreviation
                        : ""
                    }}
                  </div>
                  <div>
                    <small class="text-muted">{{ lot.expired_date }}</small>
                  </div>
                </li>
              </ul>
            </template>
          </div>
        </div>
      </template>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Factory Destination</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            typeof payloads.factory === "object" && payloads.factory
              ? payloads.factory.name
              : "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Truck ID</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            typeof payloads.incoming_transaction === "object"
              ? payloads.incoming_transaction.truck_number
              : ""
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Truck Type</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            typeof payloads.incoming_transaction === "object"
              ? payloads.incoming_transaction.truck_type
              : ""
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Estimated Arrival Time</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{
              $dateFormat(
                typeof payloads.incoming_transaction === "object" &&
                  payloads.incoming_transaction.estimated_arrival_time
                  ? payloads.incoming_transaction.estimated_arrival_time
                  : ""
              )
            }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Actual Arrival Time</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{
              $dateFormat(
                typeof payloads.incoming_transaction === "object" &&
                  payloads.incoming_transaction.actual_arrival_time
                  ? payloads.incoming_transaction.actual_arrival_time
                  : ""
              )
            }}

            {{
              $timeFormat(
                typeof payloads.incoming_transaction === "object" &&
                  payloads.incoming_transaction.actual_arrival_time
                  ? payloads.incoming_transaction.actual_arrival_time
                  : ""
              )
            }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";

export default defineComponent({
  name: "receiving-transaction-detail-transaction",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
});
</script>
