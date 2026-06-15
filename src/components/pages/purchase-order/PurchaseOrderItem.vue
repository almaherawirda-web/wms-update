<template>
  <table class="table table-bordered">
    <thead>
      <tr class="fw-bold fs-6 text-gray-800 bg-light-primary">
        <th>Material</th>
        <th class="w-150px text-center">UOM</th>
        <th class="w-150px text-center">Quantity</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in payloads.purchase_order_materials" :key="item.uuid">
        <td>{{ item.material.name }}</td>
        <td class="text-center">{{ item.material?.uom?.abbreviation }}</td>
        <td class="text-center">{{ $numberFormat(item.quantity ?? 0) }}</td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "purchase-order-item",
  props: {
    payloads: { type: Object, required: true },
  },
});
</script>
