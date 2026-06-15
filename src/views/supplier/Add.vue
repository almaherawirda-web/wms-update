<template>
  <SupplierForm widget-classes="mb-5 mb-xl-8"></SupplierForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SupplierForm from "@/components/pages/supplier/SupplierForm.vue";

export default defineComponent({
  name: "supplier-add",
  components: {
    SupplierForm,
  },
  setup() {},
});
</script>
