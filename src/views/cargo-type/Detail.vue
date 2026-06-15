<template>
  <CargoTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import CargoTypeData from "@/components/pages/cargo-type/CargoTypeData.vue";

export default defineComponent({
  name: "group-detail",
  components: { CargoTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
