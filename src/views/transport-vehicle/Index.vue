<template>
  <TransportVehicleList widget-classes="mb-5 mb-xl-8"></TransportVehicleList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import TransportVehicleList from "@/components/pages/transport-vehicle/TransportVehicleList.vue";

export default defineComponent({
  name: "transport-vehicle-index",
  components: {
    TransportVehicleList,
  },
});
</script>
