<template>
  <MaterialCategoryData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialCategoryData from "@/components/pages/material-category/MaterialCategoryData.vue";

export default defineComponent({
  name: "material-category-detail",
  components: { MaterialCategoryData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
