<template>
  <MaterialTypeForm widget-classes="mb-5 mb-xl-8"></MaterialTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialTypeForm from "@/components/pages/material-type/MaterialTypeForm.vue";

export default defineComponent({
  name: "material-type-add",
  components: {
    MaterialTypeForm,
  },
  setup() {},
});
</script>
