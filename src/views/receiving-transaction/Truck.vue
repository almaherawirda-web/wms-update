<template>
  <ReceivingTransactionTruck
    widget-classes="mb-5 mb-xl-8"
  ></ReceivingTransactionTruck>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ReceivingTransactionTruck from "@/components/pages/receiving-transaction/ReceivingTransactionTruck.vue";

export default defineComponent({
  name: "receiving-transaction-truck",
  components: {
    ReceivingTransactionTruck,
  },
  setup() {
    return {};
  },
});
</script>
