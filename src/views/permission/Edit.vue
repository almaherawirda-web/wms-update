<template>
  <PermissionForm widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import PermissionForm from "@/components/pages/permission/PermissionForm.vue";

export default defineComponent({
  name: "permission-edit",
  components: { PermissionForm },
  setup() {
    const route = useRoute();
    return { id: route.params.uuid };
  },
});
</script>
