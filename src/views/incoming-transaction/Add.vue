<template>
  <IncomingTransactionForm
    widget-classes="mb-5 mb-xl-8"
  ></IncomingTransactionForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import IncomingTransactionForm from "@/components/pages/incoming-transaction/IncomingTransactionForm.vue";

export default defineComponent({
  name: "incoming-transaction-add",
  components: {
    IncomingTransactionForm,
  },
  setup() {},
});
</script>
