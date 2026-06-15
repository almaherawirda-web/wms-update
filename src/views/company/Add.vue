<template>
  <CompanyForm widget-classes="mb-5 mb-xl-8"></CompanyForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CompanyForm from "@/components/pages/company/CompanyForm.vue";

export default defineComponent({
  name: "company-add",
  components: {
    CompanyForm,
  },
  setup() {},
});
</script>
