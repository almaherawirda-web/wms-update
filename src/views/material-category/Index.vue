<template>
  <MaterialCategoryList widget-classes="mb-5 mb-xl-8"></MaterialCategoryList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialCategoryList from "@/components/pages/material-category/MaterialCategoryList.vue";

export default defineComponent({
  name: "material-category-index",
  components: {
    MaterialCategoryList,
  },
});
</script>
