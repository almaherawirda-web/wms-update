<template>
  <DispatchOrderForm
    widget-classes="mb-5 mb-xl-8"
    :customer-delivery-order="customerDeliveryOrder"
    :location="locationUuid"
    :factory="factoryUuid"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import DispatchOrderForm from "@/components/pages/dispatch-order/DispatchOrderForm.vue";
import { useRoute } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import type { CustomerDeliveryOrder } from "@/services/customer-delivery-order/type";

export default defineComponent({
  name: "dispatch-order-add",
  components: { DispatchOrderForm },
  setup() {
    const route = useRoute();

    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const customerDeliveryOrder = ref<CustomerDeliveryOrder>({
      uuid: "",
      order_number: "",
      company: "",
      sku: "",
      qty_ctn: 0,
      qty_pack: 0,
      location: "",
      time_request: "",
      due_date: "",
      status_color: "",
      status_label: "",
      request_type: "",
      quantity_request: 0,
    });
    const locationUuid = ref<string>("");
    const factoryUuid = ref<string>("");

    const getDetailOrder = () => {
      if (route.query && route.query.delivery) {
        customerDeliveryOrderStore
          .detailOrder(String(route.query.delivery))
          .then((response) => {
            customerDeliveryOrder.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    onMounted(() => {
      getDetailOrder();

      if (route.query && route.query.location) {
        locationUuid.value = String(route.query.location);
      }

      if (route.query && route.query.factory) {
        factoryUuid.value = String(route.query.factory);
      }
    });

    return {
      customerDeliveryOrder,
      locationUuid,
      factoryUuid,
    };
  },
});
</script>
