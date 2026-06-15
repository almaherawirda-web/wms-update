<template>
  <template v-if="filter === ''">
    <CustomerDeliveryOrderList
      widget-classes="mb-5 mb-xl-8"
      :user-role="userRole"
    />
  </template>
  <template v-else>
    <CustomerDeliveryOrderFilterList
      widget-classes="mb-5 mb-xl-8"
      :filter="filter"
      :user-role="userRole"
    />
  </template>
  <div
    v-if="userRole !== 'sales'"
    class="notice bg-light-info rounded border-info border border-dashed p-5"
  >
    <span class="text-info"
      >Please use <strong>Sales User</strong> to create new data.</span
    >
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import CustomerDeliveryOrderList from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderList.vue";
import { useRoute } from "vue-router";
import CustomerDeliveryOrderFilterList from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderFilterList.vue";
import { useAuthStore } from "@/stores/auth";
import type { UserInformation } from "@/services/user-information/type";

export default defineComponent({
  name: "customer-delivery-order-index",
  components: { CustomerDeliveryOrderFilterList, CustomerDeliveryOrderList },
  setup() {
    const route = useRoute();
    const filter = ref<string>("");
    const userRole = ref<string>("root");

    const authStore = useAuthStore();
    const userInformation = ref<UserInformation | null>(null);
    const storedUser = authStore.getUserInformation();

    const updateFilter = () => {
      switch (route.path) {
        case "/customer-delivery-orders/monthly":
          filter.value = "monthly";
          break;
        case "/customer-delivery-orders/weekly":
          filter.value = "weekly";
          break;
        case "/customer-delivery-orders/daily":
          filter.value = "daily";
          break;
        default:
          filter.value = "";
          break;
      }
    };

    watch(
      () => route.path,
      () => {
        updateFilter();

        if (storedUser) {
          userInformation.value = JSON.parse(storedUser);
          if (userInformation.value) {
            userRole.value = userInformation.value.role ?? "";
          }
        }
      },
      { immediate: true }
    );

    return {
      filter,
      userRole,
    };
  },
});
</script>
