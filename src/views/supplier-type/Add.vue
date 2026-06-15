<template>
  <SupplierTypeForm widget-classes="mb-5 mb-xl-8"></SupplierTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SupplierTypeForm from "@/components/pages/supplier-type/SupplierTypeForm.vue";

export default defineComponent({
  name: "supplier-type-add",
  components: {
    SupplierTypeForm,
  },
  setup() {},
});
</script>
