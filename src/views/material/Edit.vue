<template>
  <MaterialForm widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialForm from "@/components/pages/material/MaterialForm.vue";

export default defineComponent({
  name: "material-edit",
  components: { MaterialForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
