<template>
  <ProductionStagingAreaMaterialTypeData
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ProductionStagingAreaMaterialTypeData from "@/components/pages/production-staging-area-material-type/ProductionStagingAreaMaterialTypeData.vue";

export default defineComponent({
  name: "group-detail",
  components: { ProductionStagingAreaMaterialTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
