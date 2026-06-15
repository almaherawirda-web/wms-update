<template>
  <TemperatureForm widget-classes="mb-5 mb-xl-8"></TemperatureForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import TemperatureForm from "@/components/pages/temperature/TemperatureForm.vue";

export default defineComponent({
  name: "temperature-add",
  components: {
    TemperatureForm,
  },
  setup() {},
});
</script>
