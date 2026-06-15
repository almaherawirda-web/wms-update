<template>
  <ProductionStagingAreaMaterialTypeForm
    widget-classes="mb-5 mb-xl-8"
  ></ProductionStagingAreaMaterialTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionStagingAreaMaterialTypeForm from "@/components/pages/production-staging-area-material-type/ProductionStagingAreaMaterialTypeForm.vue";

export default defineComponent({
  name: "production-staging-area-material-type-add",
  components: {
    ProductionStagingAreaMaterialTypeForm,
  },
  setup() {},
});
</script>
