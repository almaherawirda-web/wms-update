<template>
  <RolePermissionData widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import RolePermissionData from "@/components/pages/role-permission/RolePermissionData.vue";

export default defineComponent({
  name: "role-permission-detail",
  components: { RolePermissionData },
  setup() {
    const route = useRoute();
    return { id: route.params.uuid };
  },
});
</script>
