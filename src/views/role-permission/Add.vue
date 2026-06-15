<template>
  <RolePermissionForm widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import RolePermissionForm from "@/components/pages/role-permission/RolePermissionForm.vue";

export default defineComponent({
  name: "role-permission-add",
  components: { RolePermissionForm },
});
</script>
