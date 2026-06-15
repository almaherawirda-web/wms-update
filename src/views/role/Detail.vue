<template>
  <RoleData widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
  <RolePermissionsPanel widget-classes="mb-5 mb-xl-8" :role-uuid="String(id)" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import RoleData from "@/components/pages/role/RoleData.vue";
import RolePermissionsPanel from "@/components/pages/role/RolePermissionsPanel.vue";

export default defineComponent({
  name: "role-detail",
  components: { RoleData, RolePermissionsPanel },
  setup() {
    const route = useRoute();
    return { id: route.params.uuid };
  },
});
</script>
