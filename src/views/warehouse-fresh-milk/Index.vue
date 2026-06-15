<template>
  <WarehouseFreshMilkList
    widget-classes="mb-5 mb-xl-8"
  ></WarehouseFreshMilkList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseFreshMilkList from "@/components/pages/warehouse-fresh-milk/WarehouseFreshMilkList.vue";

export default defineComponent({
  name: "warehouse-fresh-milk-index",
  components: {
    WarehouseFreshMilkList,
  },
});
</script>
