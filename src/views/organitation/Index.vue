<template>
  <GroupList widget-classes="mb-5 mb-xl-8" />
  <FactoryList widget-classes="mb-5 mb-xl-8" />
  <CompanyList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import GroupList from "@/components/pages/organitation/group/Index.vue";
import FactoryList from "@/components/pages/organitation/factory/Index.vue";
import CompanyList from "@/components/pages/organitation/company/Index.vue";

export default defineComponent({
  name: "group-list",
  components: {
    GroupList,
    FactoryList,
    CompanyList,
  },
});
</script>
