<template>
  <MaterialCategoryForm widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialCategoryForm from "@/components/pages/material-category/MaterialCategoryForm.vue";

export default defineComponent({
  name: "material-category-add",
  components: {
    MaterialCategoryForm,
  },
});
</script>
