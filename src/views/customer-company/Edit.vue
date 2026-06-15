<template>
  <CustomerCompanyForm
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></CustomerCompanyForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import CustomerCompanyForm from "@/components/pages/customer-company/CustomerCompanyForm.vue";

export default defineComponent({
  name: "customer-company-edit",
  components: { CustomerCompanyForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
