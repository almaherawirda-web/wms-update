<template>
  <TransportVehicleForm widget-classes="mb-5 mb-xl-8"></TransportVehicleForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import TransportVehicleForm from "@/components/pages/transport-vehicle/TransportVehicleForm.vue";

export default defineComponent({
  name: "transport-vehicle-add",
  components: {
    TransportVehicleForm,
  },
  setup() {},
});
</script>
