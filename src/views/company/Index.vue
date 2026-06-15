<template>
  <CompanyList widget-classes="mb-5 mb-xl-8"></CompanyList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import CompanyList from "@/components/pages/company/CompanyList.vue";

export default defineComponent({
  name: "company-index",
  components: {
    CompanyList,
  },
});
</script>
