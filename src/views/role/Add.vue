<template>
  <RoleForm widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import RoleForm from "@/components/pages/role/RoleForm.vue";

export default defineComponent({
  name: "role-add",
  components: { RoleForm },
});
</script>
