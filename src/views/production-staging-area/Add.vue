<template>
  <ProductionStagingAreaForm
    widget-classes="mb-5 mb-xl-8"
  ></ProductionStagingAreaForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionStagingAreaForm from "@/components/pages/production-staging-area/ProductionStagingAreaForm.vue";

export default defineComponent({
  name: "production-staging-area-add",
  components: {
    ProductionStagingAreaForm,
  },
  setup() {},
});
</script>
