<template>
  <PalletMaterial widget-classes="mb-5 mb-xl-8"></PalletMaterial>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletMaterial from "@/components/pages/pallet/PalletMaterial.vue";

export default defineComponent({
  name: "pallet-summary-material",
  components: {
    PalletMaterial,
  },
});
</script>
