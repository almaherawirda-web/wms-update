<template>
  <PalletCategoryData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import PalletCategoryData from "@/components/pages/pallet-category/PalletCategoryData.vue";

export default defineComponent({
  name: "material-category-detail",
  components: { PalletCategoryData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
