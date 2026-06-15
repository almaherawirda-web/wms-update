<template>
  <RoleForm widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import RoleForm from "@/components/pages/role/RoleForm.vue";

export default defineComponent({
  name: "role-edit",
  components: { RoleForm },
  setup() {
    const route = useRoute();
    return { id: route.params.uuid };
  },
});
</script>
