<template>
  <SpecialLocationList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SpecialLocationList from "@/components/pages/special-location/SpecialLocationList.vue";

export default defineComponent({
  name: "special-location-index",
  components: { SpecialLocationList },
});
</script>
