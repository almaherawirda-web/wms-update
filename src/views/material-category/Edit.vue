<template>
  <MaterialCategoryForm widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialCategoryForm from "@/components/pages/material-category/MaterialCategoryForm.vue";

export default defineComponent({
  name: "material-category-edit",
  components: { MaterialCategoryForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
