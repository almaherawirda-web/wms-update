<template>
  <PalletForm widget-classes="mb-5 mb-xl-8" :data-id="id"></PalletForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import PalletForm from "@/components/pages/pallet/PalletForm.vue";

export default defineComponent({
  name: "pallet-edit",
  components: { PalletForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
