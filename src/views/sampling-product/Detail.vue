<template>
  <SamplingProductData widget-classes="mb-5 mb-xl-8"></SamplingProductData>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SamplingProductData from "@/components/pages/sampling-product/SamplingProductData.vue";

export default defineComponent({
  name: "sampling-product-detail",
  components: {
    SamplingProductData,
  },
  setup() {},
});
</script>
