<template>
  <SupplierTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import SupplierTypeData from "@/components/pages/supplier-type/SupplierTypeData.vue";

export default defineComponent({
  name: "supplier-type-detail",
  components: { SupplierTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
