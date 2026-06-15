<template>
  <TemperatureList widget-classes="mb-5 mb-xl-8"></TemperatureList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import TemperatureList from "@/components/pages/temperature/TemperatureList.vue";

export default defineComponent({
  name: "temperature-index",
  components: {
    TemperatureList,
  },
});
</script>
