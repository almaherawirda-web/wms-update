<template>
  <SpecialLocationForm widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import SpecialLocationForm from "@/components/pages/special-location/SpecialLocationForm.vue";

export default defineComponent({
  name: "special-location-edit",
  components: { SpecialLocationForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return { id };
  },
});
</script>
