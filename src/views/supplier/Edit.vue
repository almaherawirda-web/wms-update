<template>
  <SupplierForm widget-classes="mb-5 mb-xl-8" :data-id="id"></SupplierForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import SupplierForm from "@/components/pages/supplier/SupplierForm.vue";

export default defineComponent({
  name: "supplier-edit",
  components: { SupplierForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
