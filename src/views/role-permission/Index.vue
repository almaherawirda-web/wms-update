<template>
  <RolePermissionList widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import RolePermissionList from "@/components/pages/role-permission/RolePermissionList.vue";

export default defineComponent({
  name: "role-permission-index",
  components: { RolePermissionList },
});
</script>
