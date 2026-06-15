<template>
  <TransportVehicleForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></TransportVehicleForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import TransportVehicleForm from "@/components/pages/transport-vehicle/TransportVehicleForm.vue";

export default defineComponent({
  name: "transport-vehicle-edit",
  components: { TransportVehicleForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
