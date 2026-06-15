<template>
  <ReceivingFlowConfigDetail widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ReceivingFlowConfigDetail from "@/components/pages/receiving-flow-config/ReceivingFlowConfigDetail.vue";

export default defineComponent({
  name: "receiving-flow-config-detail",
  components: { ReceivingFlowConfigDetail },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;
    return { id };
  },
});
</script>
