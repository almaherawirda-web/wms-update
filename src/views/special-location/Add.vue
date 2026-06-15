<template>
  <SpecialLocationForm widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SpecialLocationForm from "@/components/pages/special-location/SpecialLocationForm.vue";

export default defineComponent({
  name: "special-location-add",
  components: { SpecialLocationForm },
});
</script>
