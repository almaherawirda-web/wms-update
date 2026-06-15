<template>
  <ProductionOrderList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionOrderList from "@/components/pages/production-order/ProductionOrderList.vue";

export default defineComponent({
  name: "production-order-index",
  components: {
    ProductionOrderList,
  },
});
</script>
