<template>
  <WarehouseGradeList widget-classes="mb-5 mb-xl-8"></WarehouseGradeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseGradeList from "@/components/pages/warehouse-grade/WarehouseGradeList.vue";

export default defineComponent({
  name: "warehouse-grade-index",
  components: {
    WarehouseGradeList,
  },
});
</script>
