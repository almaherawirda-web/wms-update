<template>
  <SupplierTypeForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></SupplierTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import SupplierTypeForm from "@/components/pages/supplier-type/SupplierTypeForm.vue";

export default defineComponent({
  name: "supplier-type-edit",
  components: { SupplierTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
