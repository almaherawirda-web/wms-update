<template>
  <WarehouseReportFreshMilkData
    :tank-number="String(id)"
    widget-classes="mb-5 mb-xl-8"
  />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseReportFreshMilkData from "@/components/pages/warehouse-report/fresh-milk/WarehouseReportFreshMilk.vue";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "warehouse-report-fresh-milk-detail",
  components: { WarehouseReportFreshMilkData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
