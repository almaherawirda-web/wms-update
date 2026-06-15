<template>
  <FinishedGoodsBookingList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsBookingList from "@/components/pages/finished-goods-booking/FinishedGoodsBookingList.vue";

export default defineComponent({
  name: "finished-goods-index",
  components: { FinishedGoodsBookingList },
});
</script>
