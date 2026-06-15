<template>
  <CargoTypeList widget-classes="mb-5 mb-xl-8"></CargoTypeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CargoTypeList from "@/components/pages/cargo-type/CargoTypeList.vue";

export default defineComponent({
  name: "cargo-type-index",
  components: {
    CargoTypeList,
  },
});
</script>
