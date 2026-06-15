<template>
  <PurchaseOrderForm widget-classes="mb-5 mb-xl-8"></PurchaseOrderForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PurchaseOrderForm from "@/components/pages/purchase-order/PurchaseOrderForm.vue";

export default defineComponent({
  name: "purchase-order-add",
  components: {
    PurchaseOrderForm,
  },
  setup() {},
});
</script>
