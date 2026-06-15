<template>
  <WarehouseGradeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import WarehouseGradeData from "@/components/pages/warehouse-grade/WarehouseGradeData.vue";

export default defineComponent({
  name: "warehouse-grade-detail",
  components: { WarehouseGradeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
