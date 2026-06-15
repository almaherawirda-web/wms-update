<template>
  <SupplierList widget-classes="mb-5 mb-xl-8"></SupplierList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SupplierList from "@/components/pages/supplier/SupplierList.vue";

export default defineComponent({
  name: "supplier-index",
  components: {
    SupplierList,
  },
});
</script>
