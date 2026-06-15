<template>
  <ProductionStagingAreaMaterialTypeList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionStagingAreaMaterialTypeList from "@/components/pages/production-staging-area-material-type/ProductionStagingAreaMaterialTypeList.vue";

export default defineComponent({
  name: "customer-company-index",
  components: {
    ProductionStagingAreaMaterialTypeList,
  },
});
</script>
