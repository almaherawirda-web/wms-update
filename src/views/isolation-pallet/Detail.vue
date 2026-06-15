<template>
  <IsolationPalletData widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import IsolationPalletData from "@/components/pages/isolation-pallet/IsolationPalletData.vue";

export default defineComponent({
  name: "isolation-pallet-detail",
  components: { IsolationPalletData },
});
</script>
