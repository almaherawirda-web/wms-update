<template>
  <FinishedGoodsBookingForm
    widget-classes="mb-5 mb-xl-8"
  ></FinishedGoodsBookingForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsBookingForm from "@/components/pages/finished-goods-booking/FinishedGoodsBookingForm.vue";

export default defineComponent({
  name: "finished-goods-booking-add",
  components: {
    FinishedGoodsBookingForm,
  },
  setup() {},
});
</script>
