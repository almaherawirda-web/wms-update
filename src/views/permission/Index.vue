<template>
  <PermissionList widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import PermissionList from "@/components/pages/permission/PermissionList.vue";

export default defineComponent({
  name: "permission-index",
  components: { PermissionList },
});
</script>
