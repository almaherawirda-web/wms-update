<template>
  <PalletCategoryForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></PalletCategoryForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import PalletCategoryForm from "@/components/pages/pallet-category/PalletCategoryForm.vue";

export default defineComponent({
  name: "pallet-category-edit",
  components: { PalletCategoryForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
