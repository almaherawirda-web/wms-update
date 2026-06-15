<template>
  <WarehouseRawMaterialList
    widget-classes="mb-5 mb-xl-8"
  ></WarehouseRawMaterialList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseRawMaterialList from "@/components/pages/warehouse-raw-material/WarehouseRawMaterialList.vue";

export default defineComponent({
  name: "warehouse-raw-material-index",
  components: {
    WarehouseRawMaterialList,
  },
});
</script>
