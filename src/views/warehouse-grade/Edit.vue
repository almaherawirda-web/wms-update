<template>
  <WarehouseGradeForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></WarehouseGradeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import WarehouseGradeForm from "@/components/pages/warehouse-grade/WarehouseGradeForm.vue";

export default defineComponent({
  name: "warehouse-grade-edit",
  components: { WarehouseGradeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
