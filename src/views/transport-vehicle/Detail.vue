<template>
  <TransportVehicleData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import TransportVehicleData from "@/components/pages/transport-vehicle/TransportVehicleData.vue";

export default defineComponent({
  name: "transport-vehicle-detail",
  components: { TransportVehicleData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
