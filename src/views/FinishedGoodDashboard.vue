<template>
  <FinishedGoodsDashboardList />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsDashboardList from "@/components/pages/dashboard/FinishedGoodsDashboardList.vue";

export default defineComponent({
  name: "finished-good-dashboard",
  components: { FinishedGoodsDashboardList },
});
</script>
