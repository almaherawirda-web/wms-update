<template>
  <WarehouseReportFreshMilkList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseReportFreshMilkList from "@/components/pages/warehouse-report/fresh-milk/WarehouseReportFreshMilkList.vue";

export default defineComponent({
  name: "warehouse-report-fresh-milk-index",
  components: {
    WarehouseReportFreshMilkList,
  },
});
</script>
