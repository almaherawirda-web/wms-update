<template>
  <ProductionNumberList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionNumberList from "@/components/pages/production-number/ProductionNumberList.vue";

export default defineComponent({
  name: "production-number-index",
  components: { ProductionNumberList },
});
</script>
