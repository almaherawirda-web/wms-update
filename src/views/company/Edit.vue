<template>
  <CompanyForm widget-classes="mb-5 mb-xl-8" :data-id="id"></CompanyForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import CompanyForm from "@/components/pages/company/CompanyForm.vue";

export default defineComponent({
  name: "company-edit",
  components: { CompanyForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
