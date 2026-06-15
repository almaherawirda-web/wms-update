<template>
  <PalletizerPalletInList></PalletizerPalletInList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletizerPalletInList from "@/components/pages/palletizer/PalletInList.vue";

export default defineComponent({
  name: "palletizer-operation-dashboard",
  components: { PalletizerPalletInList },
  setup() {
    return {};
  },
});
</script>
