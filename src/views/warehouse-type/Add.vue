<template>
  <WarehouseTypeForm widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseTypeForm from "@/components/pages/warehouse-type/WarehouseTypeForm.vue";

export default defineComponent({
  name: "warehouse-type-add",
  components: {
    WarehouseTypeForm,
  },
});
</script>
