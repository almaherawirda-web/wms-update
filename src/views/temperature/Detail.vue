<template>
  <TemperatureData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import TemperatureData from "@/components/pages/temperature/TemperatureData.vue";

export default defineComponent({
  name: "temperature-detail",
  components: { TemperatureData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
