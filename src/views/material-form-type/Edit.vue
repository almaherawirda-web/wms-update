<template>
  <MaterialFormTypeForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></MaterialFormTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialFormTypeForm from "@/components/pages/material-form-type/MaterialFormTypeForm.vue";

export default defineComponent({
  name: "material-form-type-edit",
  components: { MaterialFormTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
