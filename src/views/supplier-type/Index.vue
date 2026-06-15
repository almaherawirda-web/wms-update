<template>
  <SupplierTypeList widget-classes="mb-5 mb-xl-8"></SupplierTypeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SupplierTypeList from "@/components/pages/supplier-type/SupplierTypeList.vue";

export default defineComponent({
  name: "supplier-type-index",
  components: {
    SupplierTypeList,
  },
});
</script>
