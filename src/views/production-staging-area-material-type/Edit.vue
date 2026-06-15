<template>
  <ProductionStagingAreaMaterialTypeForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></ProductionStagingAreaMaterialTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ProductionStagingAreaMaterialTypeForm from "@/components/pages/production-staging-area-material-type/ProductionStagingAreaMaterialTypeForm.vue";

export default defineComponent({
  name: "production-staging-area-material-type-edit",
  components: { ProductionStagingAreaMaterialTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
