<template>
  <PalletSummary widget-classes="mb-5 mb-xl-8"></PalletSummary>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletSummary from "@/components/pages/pallet/PalletSummary.vue";

export default defineComponent({
  name: "pallet-index",
  components: {
    PalletSummary,
  },
});
</script>
