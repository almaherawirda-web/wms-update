<template>
  <CargoTypeForm widget-classes="mb-5 mb-xl-8"></CargoTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CargoTypeForm from "@/components/pages/cargo-type/CargoTypeForm.vue";

export default defineComponent({
  name: "cargo-type-add",
  components: {
    CargoTypeForm,
  },
  setup() {},
});
</script>
