<template>
  <WarehouseGradeForm widget-classes="mb-5 mb-xl-8"></WarehouseGradeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import WarehouseGradeForm from "@/components/pages/warehouse-grade/WarehouseGradeForm.vue";

export default defineComponent({
  name: "warehouse-grade-add",
  components: {
    WarehouseGradeForm,
  },
  setup() {},
});
</script>
