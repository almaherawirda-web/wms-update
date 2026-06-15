<template>
  <ReceivingTransactionList
    widget-classes="mb-5 mb-xl-8"
  ></ReceivingTransactionList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ReceivingTransactionList from "@/components/pages/receiving-transaction/ReceivingTransactionList.vue";

export default defineComponent({
  name: "incoming-transaction-index",
  components: {
    ReceivingTransactionList,
  },
});
</script>
