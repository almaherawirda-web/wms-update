<template>
  <CustomerCompanyForm widget-classes="mb-5 mb-xl-8"></CustomerCompanyForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CustomerCompanyForm from "@/components/pages/customer-company/CustomerCompanyForm.vue";

export default defineComponent({
  name: "customer-company-add",
  components: {
    CustomerCompanyForm,
  },
  setup() {},
});
</script>
