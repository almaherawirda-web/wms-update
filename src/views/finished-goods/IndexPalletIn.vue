<template>
  <FinishedGoodsPallet
    widget-classes="mb-5 mb-xl-8"
    payloads="single"
    :pallet-in="true"
  />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsPallet from "@/components/pages/finished-goods/FinishedGoodsPallet.vue";

export default defineComponent({
  name: "finished-goods-index-pallet",
  components: { FinishedGoodsPallet },
});
</script>
