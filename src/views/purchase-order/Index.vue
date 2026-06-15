<template>
  <template v-if="filter === ''">
    <PurchaseOrderList widget-classes="mb-5 mb-xl-8" />
  </template>
  <template v-else>
    <PurchaseOrderMonthly
      v-if="filter === 'monthly'"
      widget-classes="mb-5 mb-xl-8"
      :filter="filter"
    />
    <PurchaseOrderFilter
      v-else
      widget-classes="mb-5 mb-xl-8"
      :filter="filter"
    />
  </template>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import PurchaseOrderList from "@/components/pages/purchase-order/PurchaseOrderList.vue";
import PurchaseOrderMonthly from "@/components/pages/purchase-order/PurchaseOrderMonthly.vue";
import PurchaseOrderFilter from "@/components/pages/purchase-order/PurchaseOrderFilter.vue";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "purchase-order-index",
  components: {
    PurchaseOrderList,
    PurchaseOrderMonthly,
    PurchaseOrderFilter,
  },
  setup() {
    const route = useRoute();
    const filter = ref<string>("");

    const updateFilter = () => {
      switch (route.path) {
        case "/purchase-orders/monthly":
          filter.value = "monthly";
          break;
        case "/purchase-orders/weekly":
          filter.value = "weekly";
          break;
        case "/purchase-orders/daily":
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
      },
      { immediate: true }
    );

    return {
      filter,
    };
  },
});
</script>
