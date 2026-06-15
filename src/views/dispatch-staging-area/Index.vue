<template>
  <DispatchStagingAreaList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import DispatchStagingAreaList from "@/components/pages/dispatch-staging-area/DispatchStagingAreaList.vue";

export default defineComponent({
  name: "dispatch-staging-area",
  components: { DispatchStagingAreaList },
});
</script>
