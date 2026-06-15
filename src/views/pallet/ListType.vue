<template>
  <PalletList
    widget-classes="mb-5 mb-xl-8"
    :pallet-type="selectedType"
  ></PalletList>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import PalletList from "@/components/pages/pallet/PalletList.vue";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "pallet-list-type-index",
  components: {
    PalletList,
  },
  setup() {
    const route = useRoute();
    const selectedType = ref<string>("");

    watch(
      () => route.name,
      (name) => {
        switch (name) {
          case "pallet-list-rm":
            selectedType.value = "RM";
            break;
          case "pallet-list-pm":
            selectedType.value = "PM";
            break;
          case "pallet-list-fg":
            selectedType.value = "FG";
            break;
          default:
            selectedType.value = "";
            break;
        }
      },
      { immediate: true }
    );

    return {
      selectedType,
    };
  },
});
</script>
