<template>
  <MaterialDashboardList />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialDashboardList from "@/components/pages/dashboard/MaterialDashboardList.vue";

export default defineComponent({
  name: "material-dashboard",
  components: { MaterialDashboardList },
});
</script>
