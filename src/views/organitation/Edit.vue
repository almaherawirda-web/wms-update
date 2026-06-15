<template>
  <GroupEdit widget-classes="mb-5 mb-xl-8" />
  <FactoryEdit widget-classes="mb-5 mb-xl-8" />
  <CompanyEdit widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import GroupEdit from "@/components/pages/organitation/group/Edit.vue";
import FactoryEdit from "@/components/pages/organitation/factory/Edit.vue";
import CompanyEdit from "@/components/pages/organitation/company/Edit.vue";

export default defineComponent({
  name: "group-list",
  components: {
    GroupEdit,
    FactoryEdit,
    CompanyEdit,
  },
});
</script>
