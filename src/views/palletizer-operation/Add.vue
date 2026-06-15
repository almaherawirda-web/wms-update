<template>
  <PalletizerPalletInForm></PalletizerPalletInForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletizerPalletInForm from "@/components/pages/palletizer/PalletInForm.vue";

export default defineComponent({
  name: "palletizer-operation-add",
  components: { PalletizerPalletInForm },
  setup() {
    return {};
  },
});
</script>
