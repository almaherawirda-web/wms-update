<template>
  <PermissionData widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import PermissionData from "@/components/pages/permission/PermissionData.vue";

export default defineComponent({
  name: "permission-detail",
  components: { PermissionData },
  setup() {
    const route = useRoute();
    return { id: route.params.uuid };
  },
});
</script>
