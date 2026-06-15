<template>
  <MaterialSpecificationForm
    widget-classes="mb-5 mb-xl-8"
    form-event="Update"
    :data-id="id"
  ></MaterialSpecificationForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import MaterialSpecificationForm from "@/components/pages/material-specification/MaterialSpecificationForm.vue";

export default defineComponent({
  name: "material-specification-edit",
  components: { MaterialSpecificationForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
