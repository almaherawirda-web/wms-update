<template>
  <CustomerDeliveryOrderForm
    widget-classes="mb-5 mb-xl-8"
  ></CustomerDeliveryOrderForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CustomerDeliveryOrderForm from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderForm.vue";

export default defineComponent({
  name: "customer-delivery-order-add",
  components: { CustomerDeliveryOrderForm },
});
</script>
