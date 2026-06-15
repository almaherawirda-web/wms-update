<template>
  <UomForm widget-classes="mb-5 mb-xl-8"></UomForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import UomForm from "@/components/pages/uom/UomForm.vue";

export default defineComponent({
  name: "uom-add",
  components: {
    UomForm,
  },
  setup() {},
});
</script>
