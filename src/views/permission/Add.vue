<template>
  <PermissionForm widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import PermissionForm from "@/components/pages/permission/PermissionForm.vue";

export default defineComponent({
  name: "permission-add",
  components: { PermissionForm },
});
</script>
