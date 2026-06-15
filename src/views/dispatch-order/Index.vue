<template>
  <template v-if="filter === ''">
    <DispatchOrderList widget-classes="mb-5 mb-xl-8" />
  </template>
  <template v-else>
    <DispatchOrderFilterList widget-classes="mb-5 mb-xl-8" :filter="filter" />
  </template>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import DispatchOrderList from "@/components/pages/dispatch-order/DispatchOrderList.vue";
import { useRoute } from "vue-router";
import DispatchOrderFilterList from "@/components/pages/dispatch-order/DispatchOrderFilterList.vue";

export default defineComponent({
  name: "dispatch-order-index",
  components: {
    DispatchOrderFilterList,
    DispatchOrderList,
  },
  setup() {
    const route = useRoute();
    const filter = ref<string>("");

    const updateFilter = () => {
      switch (route.path) {
        case "/dispatch-orders/monthly":
          filter.value = "monthly";
          break;
        case "/dispatch-orders/weekly":
          filter.value = "weekly";
          break;
        case "/dispatch-orders/daily":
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
