<template>
  <WarehouseForm widget-classes="mb-5 mb-xl-8"></WarehouseForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseForm from "@/components/pages/warehouse/WarehouseForm.vue";

export default defineComponent({
  name: "warehouse-edit",
  components: {
    WarehouseForm,
  },
  setup() {},
});
</script>
