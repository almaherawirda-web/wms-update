<template>
  <ProductionStagingAreaList
    widget-classes="mb-5 mb-xl-8"
  ></ProductionStagingAreaList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionStagingAreaList from "@/components/pages/production-staging-area/ProductionStagingAreaList.vue";

export default defineComponent({
  name: "production-staging-area-index",
  components: {
    ProductionStagingAreaList,
  },
});
</script>
