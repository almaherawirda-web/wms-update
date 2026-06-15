<template>
  <WarehouseList widget-classes="mb-5 mb-xl-8"></WarehouseList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseList from "@/components/pages/warehouse/WarehouseList.vue";

export default defineComponent({
  name: "warehouse-index",
  components: {
    WarehouseList,
  },
});
</script>
