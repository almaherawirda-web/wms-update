<template>
  <TemperatureForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></TemperatureForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import TemperatureForm from "@/components/pages/temperature/TemperatureForm.vue";

export default defineComponent({
  name: "temperature-edit",
  components: { TemperatureForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
