<template>
  <MaterialTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialTypeData from "@/components/pages/material-type/MaterialTypeData.vue";

export default defineComponent({
  name: "material-type-detail",
  components: { MaterialTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
