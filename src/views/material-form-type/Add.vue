<template>
  <MaterialFormTypeForm widget-classes="mb-5 mb-xl-8"></MaterialFormTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialFormTypeForm from "@/components/pages/material-form-type/MaterialFormTypeForm.vue";

export default defineComponent({
  name: "material-form-type-add",
  components: {
    MaterialFormTypeForm,
  },
  setup() {},
});
</script>
