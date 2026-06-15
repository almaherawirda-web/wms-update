<template>
  <MaterialSpecificationForm
    widget-classes="mb-5 mb-xl-8"
    form-event="Create"
  ></MaterialSpecificationForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialSpecificationForm from "@/components/pages/material-specification/MaterialSpecificationForm.vue";

export default defineComponent({
  name: "uom-add",
  components: {
    MaterialSpecificationForm,
  },
  setup() {},
});
</script>
