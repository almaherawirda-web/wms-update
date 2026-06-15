<template>
  <MaterialTypeForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></MaterialTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialTypeForm from "@/components/pages/material-type/MaterialTypeForm.vue";

export default defineComponent({
  name: "material-type-edit",
  components: { MaterialTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
