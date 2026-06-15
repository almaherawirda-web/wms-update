<template>
  <div class="row mb-5">
    <label class="col-3 fs-4">Start Receiving</label>
    <div class="col-9 fs-4 fw-bolder">
      {{ $dateFormat(receiving.start_receiving_date ?? "") }}
      {{ $timeFormat(receiving.start_receiving_date ?? "") }}
    </div>
  </div>

  <div class="row mb-10">
    <label class="col-3 fs-4">End Receiving</label>
    <div class="col-9 fs-4 fw-bolder">
      {{ $dateFormat(receiving.end_receiving_date ?? "") }}
      {{ $timeFormat(receiving.end_receiving_date ?? "") }}
    </div>
  </div>

  <table class="table table-bordered">
    <thead>
      <tr class="bg-light-primary">
        <th class="text-center w-50px">#</th>
        <th class="text-center w-500px">Pallet Information</th>
        <th class="text-center w-100px">Lot</th>
        <th class="text-center w-100px">Quantity</th>
      </tr>
    </thead>
    <tbody>
      <template
        v-if="receiving.distributions && receiving.distributions.length > 0"
      >
        <tr v-for="(item, index) in receiving.distributions" :key="index">
          <td class="text-center align-middle">{{ index + 1 }}</td>
          <td class="align-middle">
            <div class="row">
              <div class="col-3 text-muted">Pallet Number</div>
              <div class="col-9 fw-bolder">
                : {{ item.pallet_number ?? "" }}
              </div>
            </div>
            <div class="row">
              <div class="col-3 text-muted">Pallet ID</div>
              <div class="col-9">
                <span>: </span>
                <template v-if="item.use_pallet">
                  <span v-if="item.pallet">{{ item.pallet.name ?? "-" }}</span>
                  <span v-else>{{ item.pallet_id ?? "-" }}</span>
                </template>
              </div>
            </div>
            <div class="row">
              <div class="col-3 text-muted">Expired Date</div>
              <div class="col-9">: {{ item.expired_date }}</div>
            </div>
            <div class="row">
              <div class="col-3 text-muted">Type</div>
              <div class="col-9">
                <span>: </span>
                <span
                  :class="[
                    item.is_half_pallet ? 'text-warning' : 'text-success',
                  ]"
                  >{{
                    item.is_half_pallet ? "Half Pallet" : "Full Pallet"
                  }}</span
                >
              </div>
            </div>
            <div class="row">
              <div class="col-3 text-muted">Location</div>
              <div class="col-9">
                <span>: </span>
                <span class="me-1"
                  >{{
                    typeof item.warehouse === "object"
                      ? item.warehouse.name
                      : ""
                  }}
                  -</span
                >
                <span class="text-muted">{{
                  $locationFormat(item.location ?? "")
                }}</span>
              </div>
            </div>
          </td>
          <td class="text-center align-middle">
            <span>{{ item.lot }}</span>
          </td>
          <td class="align-middle">
            <div class="d-flex flex-column text-end">
              <span
                >{{ $numberFormat(item.unit_quantity ?? 0) }}
                {{ material.on_pallet_type ?? "(Null)" }}</span
              >
              <small class="text-muted"
                >{{ $numberFormat(item.quantity ?? 0) }} kg</small
              >
            </div>
          </td>
        </tr>
      </template>
      <template v-else>
        <tr>
          <td colspan="6">Please add a new location of the distribution.</td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import type { ReceivingTransactionReceiving } from "@/services/receiving-transaction-receiving/type";
import type { Material } from "@/services/material/type";

export default defineComponent({
  name: "receiving-distribution-view-data",
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
    receiving: {
      type: Object as () => ReceivingTransactionReceiving,
      required: true,
    },
    material: {
      type: Object as () => Material,
      required: true,
    },
  },
});
</script>
