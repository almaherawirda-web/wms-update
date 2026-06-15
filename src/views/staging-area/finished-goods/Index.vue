<template>
  <FinishedGoodsStagingAreaList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsStagingAreaList from "@/components/pages/staging-area/finished-goods/StagingAreaList.vue";

export default defineComponent({
  name: "staging-area-finished-goods-index",
  components: { FinishedGoodsStagingAreaList },
});
</script>
