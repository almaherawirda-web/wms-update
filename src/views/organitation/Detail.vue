<template>
  <GroupDetail widget-classes="mb-5 mb-xl-8" />
  <FactoryDetail widget-classes="mb-5 mb-xl-8" />
  <CompanyDetail widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import GroupDetail from "@/components/pages/organitation/group/Detail.vue";
import FactoryDetail from "@/components/pages/organitation/factory/Detail.vue";
import CompanyDetail from "@/components/pages/organitation/company/Detail.vue";

export default defineComponent({
  name: "group-list",
  components: {
    GroupDetail,
    FactoryDetail,
    CompanyDetail,
  },
});
</script>
