<template>
  <table class="table">
    <tbody>
      <tr>
        <td class="w-50 fs-4 pb-0">Order Quantity</td>
        <td class="w-50 fs-4 pb-0 fw-bolder text-end">
          {{
            $numberFormat(
              typeof payloads.incoming_transaction_material === "object" &&
                payloads.incoming_transaction_material.quantity
                ? payloads.incoming_transaction_material.quantity
                : 0
            )
          }}
          kg
        </td>
      </tr>
      <template
        v-if="
          typeof payloads === 'object' &&
          payloads.incoming_transaction_material_lot &&
          payloads.incoming_transaction_material_lot.length > 0 &&
          !payloads.is_warehouse_tank
        "
      >
        <tr
          v-for="(item, index) in payloads.incoming_transaction_material_lot"
          :key="index"
        >
          <td class="w-50 py-0 text-muted fs-8">Lot: {{ item.lot }}</td>
          <td class="w-50 py-0 text-muted fs-8 text-end">
            {{ $numberFormat(item.quantity ?? 0) }} kg
          </td>
        </tr>
      </template>
      <tr>
        <td class="w-50 fs-4 pb-0">Reception Station</td>
        <td class="w-50 fs-4 pb-0 fw-bolder text-end">
          {{ $numberFormat(totalReceptionStation ?? 0) }} kg
        </td>
      </tr>
      <template
        v-if="
          typeof receivingLotSummary === 'object' &&
          receivingLotSummary.length > 0 &&
          !payloads.is_warehouse_tank
        "
      >
        <tr v-for="(item, index) in receivingLotSummary" :key="index">
          <td class="w-50 py-0 text-muted fs-8">Lot: {{ item.lot }}</td>
          <td class="w-50 py-0 text-muted fs-8 text-end">
            {{ $numberFormat(item.total ?? 0) }} kg
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import type { ReceivingLotSummary } from "@/services/receiving-transaction-receiving/type";

export default defineComponent({
  name: "receiving-distribution-total-data",
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
    totalReceptionStation: {
      type: Number,
      default: 0,
    },
    receivingLotSummary: {
      type: Object as () => ReceivingLotSummary[],
      required: true,
    },
  },
});
</script>
