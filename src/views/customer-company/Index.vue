<template>
  <CustomerCompanyList widget-classes="mb-5 mb-xl-8"></CustomerCompanyList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CustomerCompanyList from "@/components/pages/customer-company/CustomerCompanyList.vue";

export default defineComponent({
  name: "customer-company-index",
  components: {
    CustomerCompanyList,
  },
});
</script>
