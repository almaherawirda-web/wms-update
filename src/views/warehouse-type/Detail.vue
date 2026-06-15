<template>
  <WarehouseTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import WarehouseTypeData from "@/components/pages/warehouse-type/WarehouseTypeData.vue";

export default defineComponent({
  name: "warehouse-type-detail",
  components: { WarehouseTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
