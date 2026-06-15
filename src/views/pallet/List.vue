<template>
  <PalletList widget-classes="mb-5 mb-xl-8"></PalletList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletList from "@/components/pages/pallet/PalletList.vue";

export default defineComponent({
  name: "pallet-list-index",
  components: {
    PalletList,
  },
});
</script>
