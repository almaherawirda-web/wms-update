<template>
  <ReceivingFlowConfigList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ReceivingFlowConfigList from "@/components/pages/receiving-flow-config/ReceivingFlowConfigList.vue";

export default defineComponent({
  name: "receiving-flow-config-index",
  components: { ReceivingFlowConfigList },
});
</script>
