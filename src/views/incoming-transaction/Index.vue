<template>
  <template v-if="filter === ''">
    <IncomingTransactionList widget-classes="mb-5 mb-xl-8" />
  </template>
  <template v-else>
    <IncomingTransactionMonthly
      v-if="filter === 'monthly'"
      widget-classes="mb-5 mb-xl-8"
      :filter="filter"
    />
    <IncomingTransactionFilter
      v-else
      widget-classes="mb-5 mb-xl-8"
      :filter="filter"
    />
  </template>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import { useRoute } from "vue-router";
import IncomingTransactionList from "@/components/pages/incoming-transaction/IncomingTransactionList.vue";
import IncomingTransactionMonthly from "@/components/pages/incoming-transaction/IncomingTransactionMonthly.vue";
import IncomingTransactionFilter from "@/components/pages/incoming-transaction/IncomingTransactionFilter.vue";

export default defineComponent({
  name: "incoming-transaction-index",
  components: {
    IncomingTransactionFilter,
    IncomingTransactionMonthly,
    IncomingTransactionList,
  },
  setup() {
    const route = useRoute();
    const filter = ref<string>("");

    const updateFilter = () => {
      switch (route.path) {
        case "/incoming-transactions/monthly":
          filter.value = "monthly";
          break;
        case "/incoming-transactions/weekly":
          filter.value = "weekly";
          break;
        case "/incoming-transactions/daily":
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
