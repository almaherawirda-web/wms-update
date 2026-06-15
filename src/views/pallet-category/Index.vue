<template>
  <PalletCategoryList widget-classes="mb-5 mb-xl-8"></PalletCategoryList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletCategoryList from "@/components/pages/pallet-category/PalletCategoryList.vue";

export default defineComponent({
  name: "pallet-category-index",
  components: {
    PalletCategoryList,
  },
});
</script>
