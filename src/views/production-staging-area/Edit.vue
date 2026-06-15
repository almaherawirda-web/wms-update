<template>
  <ProductionStagingAreaForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></ProductionStagingAreaForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ProductionStagingAreaForm from "@/components/pages/production-staging-area/ProductionStagingAreaForm.vue";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "production-staging-area-edit",
  components: {
    ProductionStagingAreaForm,
  },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
