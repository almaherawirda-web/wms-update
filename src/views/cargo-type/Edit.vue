<template>
  <CargoTypeForm widget-classes="mb-5 mb-xl-8" :data-id="id"></CargoTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import CargoTypeForm from "@/components/pages/cargo-type/CargoTypeForm.vue";

export default defineComponent({
  name: "cargo-type-edit",
  components: { CargoTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
