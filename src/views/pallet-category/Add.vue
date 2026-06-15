<template>
  <PalletCategoryForm widget-classes="mb-5 mb-xl-8"></PalletCategoryForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import PalletCategoryForm from "@/components/pages/pallet-category/PalletCategoryForm.vue";

export default defineComponent({
  name: "pallet-category-add",
  components: {
    PalletCategoryForm,
  },
  setup() {},
});
</script>
