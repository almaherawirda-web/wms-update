<template>
  <PalletizerPalletInScan></PalletizerPalletInScan>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletizerPalletInScan from "@/components/pages/palletizer/PalletInScan.vue";

export default defineComponent({
  name: "palletizer-operation-scan",
  components: { PalletizerPalletInScan },
  setup() {
    return {};
  },
});
</script>
