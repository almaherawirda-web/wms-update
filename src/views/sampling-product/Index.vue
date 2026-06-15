<template>
  <SamplingProductList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SamplingProductList from "@/components/pages/sampling-product/SamplingProductList.vue";

export default defineComponent({
  name: "sampling-product-index",
  components: { SamplingProductList },
});
</script>
