<template>
  <ProductionOrderForm widget-classes="mb-5 mb-xl-8"></ProductionOrderForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionOrderForm from "@/components/pages/production-order/ProductionOrderForm.vue";

export default defineComponent({
  name: "production-order-add",
  components: { ProductionOrderForm },
});
</script>
