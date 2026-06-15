<template>
  <FinishedGoodsList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsList from "@/components/pages/finished-goods/FinishedGoodsList.vue";

export default defineComponent({
  name: "finished-goods-index",
  components: { FinishedGoodsList },
});
</script>
