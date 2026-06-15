<template>
  <table class="table table-bordered">
    <tbody>
      <tr>
        <td class="w-200px bg-light-primary">Material</td>
        <td :class="[boldValue ? 'fw-bolder' : '']">
          {{ typeof material === "object" ? material.name : "" }}
        </td>
      </tr>
      <tr>
        <td class="bg-light-primary">SKU Name</td>
        <td :class="[boldValue ? 'fw-bolder' : '']">
          {{ typeof material === "object" ? material.sku_name : "" }}
        </td>
      </tr>
      <tr>
        <td class="bg-light-primary">SKU Code</td>
        <td :class="[boldValue ? 'fw-bolder' : '']">
          {{ typeof material === "object" ? material.sku_code : "" }}
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { Material } from "@/services/material/type";
import type { IncomingTransactionMaterial } from "@/services/incoming-transaction-material/type";

export default defineComponent({
  name: "material-information-table",
  props: {
    material: {
      type: Object as () => Material,
      required: true,
    },
    incomingTransactionMaterial: {
      type: Object as () => IncomingTransactionMaterial,
      required: true,
    },
    boldValue: {
      type: Boolean,
      default: false,
    },
  },
});
</script>
