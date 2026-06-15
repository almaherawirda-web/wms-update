<template>
  <MaterialFormTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialFormTypeData from "@/components/pages/material-form-type/MaterialFormTypeData.vue";

export default defineComponent({
  name: "material-form-type-detail",
  components: { MaterialFormTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
