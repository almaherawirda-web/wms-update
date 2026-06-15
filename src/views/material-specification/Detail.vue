<template>
  <MaterialSpecificationData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialSpecificationData from "@/components/pages/material-specification/MaterialSpecificationData.vue";

export default defineComponent({
  name: "material-specification-detail",
  components: { MaterialSpecificationData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
