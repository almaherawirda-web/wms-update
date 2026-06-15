<template>
  <FactoryForm widget-classes="mb-5 mb-xl-8"></FactoryForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FactoryForm from "@/components/pages/factory/FactoryForm.vue";

export default defineComponent({
  name: "factory-add",
  components: {
    FactoryForm,
  },
  setup() {},
});
</script>
