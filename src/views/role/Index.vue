<template>
  <RoleList widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import RoleList from "@/components/pages/role/RoleList.vue";

export default defineComponent({
  name: "role-index",
  components: { RoleList },
});
</script>
