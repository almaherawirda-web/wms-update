<template>
  <WarehouseTypeList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseTypeList from "@/components/pages/warehouse-type/WarehouseTypeList.vue";

export default defineComponent({
  name: "warehouse-type-index",
  components: {
    WarehouseTypeList,
  },
});
</script>
