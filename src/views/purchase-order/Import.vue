<template>
  <PurchaseOrderImportForm widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PurchaseOrderImportForm from "@/components/pages/purchase-order/PurchaseOrderImportForm.vue";

export default defineComponent({
  name: "purchase-order-import",
  components: { PurchaseOrderImportForm },
});
</script>
