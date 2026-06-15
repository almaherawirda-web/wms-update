<template>
  <IsolationPalletList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import IsolationPalletList from "@/components/pages/isolation-pallet/IsolationPalletList.vue";

export default defineComponent({
  name: "isolation-pallet-index",
  components: { IsolationPalletList },
});
</script>
