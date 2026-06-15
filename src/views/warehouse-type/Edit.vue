<template>
  <WarehouseTypeForm widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import WarehouseTypeForm from "@/components/pages/warehouse-type/WarehouseTypeForm.vue";

export default defineComponent({
  name: "warehouse-type-edit",
  components: { WarehouseTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
